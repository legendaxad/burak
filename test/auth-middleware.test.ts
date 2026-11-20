import "./setup-env";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import memberController from "../src/controllers/member.controller";
import { extractAccessToken } from "../src/libs/utils/auth-token";

const SECRET = "test-only-secret";
const payload = { _id: "6acc9112cd908100a7f0e64a", memberNick: "tester", memberType: "USER" };
const validToken = () => jwt.sign(payload, SECRET, { expiresIn: "6h" });
const expiredToken = () =>
  jwt.sign({ ...payload, exp: Math.floor(Date.now() / 1000) - 60 }, SECRET);
const wrongSecretToken = () => jwt.sign(payload, "another-secret", { expiresIn: "6h" });

interface FakeRequest {
  headers: Record<string, string | undefined>;
  cookies: Record<string, string | undefined>;
  member?: { memberNick: string };
}

function makeReq(opts: { authorization?: string; cookie?: string } = {}): FakeRequest {
  return {
    headers: opts.authorization === undefined ? {} : { authorization: opts.authorization },
    cookies: opts.cookie === undefined ? {} : { accessToken: opts.cookie },
  };
}

function makeRes() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(body: unknown) {
      res.body = body;
      return res;
    },
  };
  return res;
}

async function runVerify(req: FakeRequest) {
  const res = makeRes();
  let nextCalled = false;
  await memberController.verifyAuth(req, res, () => {
    nextCalled = true;
  });
  return { res, nextCalled };
}

async function runRetrieve(req: FakeRequest) {
  let nextCalled = false;
  await memberController.retrieveAuth(req, makeRes(), () => {
    nextCalled = true;
  });
  return { nextCalled };
}

describe("extractAccessToken", () => {
  it("reads a Bearer header", () => {
    assert.equal(extractAccessToken(makeReq({ authorization: "Bearer abc.def.ghi" }) as never), "abc.def.ghi");
  });
  it("accepts the scheme case-insensitively", () => {
    assert.equal(extractAccessToken(makeReq({ authorization: "bearer abc" }) as never), "abc");
  });
  it("falls back to the accessToken cookie", () => {
    assert.equal(extractAccessToken(makeReq({ cookie: "cookie-token" }) as never), "cookie-token");
  });
  it("prefers the Bearer header over the cookie", () => {
    assert.equal(
      extractAccessToken(makeReq({ authorization: "Bearer header-token", cookie: "cookie-token" }) as never),
      "header-token",
    );
  });
  it("ignores non-Bearer schemes and uses the cookie", () => {
    assert.equal(
      extractAccessToken(makeReq({ authorization: "Basic dXNlcjpwYXNz", cookie: "cookie-token" }) as never),
      "cookie-token",
    );
  });
  it("returns undefined for an empty Bearer value and no cookie", () => {
    assert.equal(extractAccessToken(makeReq({ authorization: "Bearer " }) as never), undefined);
  });
  it("returns undefined when cookies were not parsed", () => {
    assert.equal(extractAccessToken({ headers: {} } as never), undefined);
  });
});

describe("verifyAuth", () => {
  it("authenticates with a valid Bearer token", async () => {
    const req = makeReq({ authorization: `Bearer ${validToken()}` });
    const { nextCalled } = await runVerify(req);
    assert.equal(nextCalled, true);
    assert.equal(req.member?.memberNick, "tester");
  });

  it("still authenticates with a valid accessToken cookie (existing web behaviour)", async () => {
    const req = makeReq({ cookie: validToken() });
    const { nextCalled } = await runVerify(req);
    assert.equal(nextCalled, true);
    assert.equal(req.member?.memberNick, "tester");
  });

  it("rejects a request without any token with 401", async () => {
    const { res, nextCalled } = await runVerify(makeReq());
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 401);
  });

  it("rejects a Bearer token signed with another secret (unchanged 500 behaviour)", async () => {
    const { res, nextCalled } = await runVerify(makeReq({ authorization: `Bearer ${wrongSecretToken()}` }));
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 500);
  });

  it("rejects an expired Bearer token (unchanged 500 behaviour, documented as B7)", async () => {
    const { res, nextCalled } = await runVerify(makeReq({ authorization: `Bearer ${expiredToken()}` }));
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 500);
  });

  it("does not fall back to a valid cookie when the Bearer token is invalid", async () => {
    const { nextCalled } = await runVerify(
      makeReq({ authorization: `Bearer ${wrongSecretToken()}`, cookie: validToken() }),
    );
    assert.equal(nextCalled, false);
  });
});

describe("retrieveAuth", () => {
  it("attaches the member for a valid Bearer token", async () => {
    const req = makeReq({ authorization: `Bearer ${validToken()}` });
    const { nextCalled } = await runRetrieve(req);
    assert.equal(nextCalled, true);
    assert.equal(req.member?.memberNick, "tester");
  });

  it("attaches the member for a valid cookie", async () => {
    const req = makeReq({ cookie: validToken() });
    await runRetrieve(req);
    assert.equal(req.member?.memberNick, "tester");
  });

  it("continues anonymously for an invalid token", async () => {
    const req = makeReq({ authorization: "Bearer not-a-jwt" });
    const { nextCalled } = await runRetrieve(req);
    assert.equal(nextCalled, true);
    assert.equal(req.member, undefined);
  });

  it("continues anonymously without a token", async () => {
    const req = makeReq();
    const { nextCalled } = await runRetrieve(req);
    assert.equal(nextCalled, true);
    assert.equal(req.member, undefined);
  });
});
