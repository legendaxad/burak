// Loaded before the controller so AuthService reads a test-only secret.
// Never use the real SECRET_TOKEN in tests.
process.env.SECRET_TOKEN = "test-only-secret";
