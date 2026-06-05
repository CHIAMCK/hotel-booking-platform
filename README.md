# Hotel Booking Platform

## PostgreSQL setup

1. Copy the example environment file:

   ```sh
   cp .env.example .env
   ```

2. Start PostgreSQL:

   ```sh
   docker compose up -d postgres
   ```

3. Start the API:

   ```sh
   npm run dev
   ```

The API validates the PostgreSQL connection on startup. You can also check it with:

```sh
curl http://localhost:3000/health/db
```

### Reset local PostgreSQL

If PostgreSQL starts but the API reports that `hotel_user` does not exist, the local Docker volume was likely initialized before the expected credentials were configured. Reset the local development database with:

```sh
docker compose down -v
docker compose up -d postgres
```
