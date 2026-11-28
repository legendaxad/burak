# Demo data seed

Adds a realistic BURAK menu (60 products) and 26 customer accounts to the database in `MONGO_URL`.

```bash
npm run seed               # insert missing demo records
npm run seed -- --dry-run  # show what would be inserted, write nothing
```

## Demo login

| Account | memberNick | Password |
| --- | --- | --- |
| Demo customer | `burak_demo` | `BurakDemo#2026` |
| Other seeded customers (see `data/members.ts`) | e.g. `minji_kim`, `emre_yilmaz` | `BurakGuest#2026` (override with `SEED_CUSTOMER_PASSWORD` before the first seed) |

Log in with `POST /member/login` and `{"memberNick": "burak_demo", "memberPassword": "BurakDemo#2026"}`.

These passwords are public demo credentials. Do not reuse them for real accounts.

## How it stays safe

- **Additive only.** The seed never updates or deletes anything.
- **Seed identifier.** Every record's `_id` is `sha1("burak-seed:<kind>:<key>")` truncated to 24 hex characters. On a re-run, records that already exist are skipped. To find seed records, look for `productImages`/`memberImage` starting with `uploads/products/seed-` or `uploads/members/seed-`.
- **Conflict check.** If a non-seed record already uses the same product name, size and volume, or the same member nick or phone, the seed item is skipped and reported.
- **Existing code paths.** Products are created through `ProductService.createNewProduct` and members through `MemberService.signup`, which does the bcrypt hashing.
- **Images.** Images are downloaded once from TheMealDB, TheCocktailDB and randomuser.me into `uploads/` (which is git-ignored). They are stored as relative paths, the same format multer uses. A re-run on a new machine downloads any missing files again.

## Editing the data

Add entries to `data/products.ts` or `data/members.ts` and run the seed again. Don't rename an existing `key` or `memberNick`, because it determines the `_id`.
