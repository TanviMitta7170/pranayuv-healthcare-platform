Developer quickstart

- Run backend tests (use test profile with H2 in-memory DB):

```bash
# from repository root
cd backend
./mvnw -DskipITs=true -Dspring.profiles.active=test test
```

- Compile backend:

```bash
cd backend
./mvnw clean compile
```

- Build frontend:

```bash
cd frontend
npm ci
npm run build
```

Notes:
- The `test` profile uses an in-memory H2 database defined in `src/test/resources/application-test.properties` so tests and CI do not require a local MySQL instance.
- The CI workflow runs backend tests on Java 17 and Java 21 using the `test` profile and H2 (see .github/workflows/ci.yml).
- Production behavior is unchanged; do not set `spring.profiles.active=test` in production deployments.
- The `INITIAL_ADMIN_PASSWORD` environment variable is required to create an initial admin user at startup and is intentionally not auto-generated.
