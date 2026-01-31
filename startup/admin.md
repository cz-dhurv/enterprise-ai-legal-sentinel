# Database Integration Overview

This project uses **Prisma ORM** with a **SQLite** database (`dev.db`).

## 1. How to Update the Database Schema
To add new tables (models) or columns (fields) to your existing database:

1.  **Modify `prisma/schema.prisma`**:
    Define your new models or update existing ones.
    ```prisma
    model NewFeature {
      id        String   @id @default(uuid())
      name      String
      createdAt DateTime @default(now())
    }
    ```

2.  **Apply Changes**:
    Run the following command in your terminal to update the database file (`dev.db`) and the Prisma Client:
    ```bash
    npx prisma db push
    ```
    *(Alternatively, use `npx prisma migrate dev` if you want to keep a history of migrations).*

---

## 2. How to Change the Database Source
If you want to switch from SQLite to another provider (e.g., **PostgreSQL**, **MySQL**, or **Supabase**), follow these steps:

### Step A: Update Connection String
Open your `.env` file and replace the `DATABASE_URL` with your new connection string.
*   **PostgreSQL Example:**
    ```bash
    DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
    ```

### Step B: Update Prisma Configuration
Open `prisma/schema.prisma` and change the `provider` in the `datasource` block.
```prisma
datasource db {
  provider = "postgresql" // change from "sqlite" to "postgresql" or "mysql"
  url      = env("DATABASE_URL")
}
```

### Step C: Sync with New Database
Run these commands to generate the client and push your schema to the new database source:
```bash
npx prisma generate
npx prisma db push
```

---

## 3. References

### Technologies
- **Prisma**: [https://www.prisma.io/docs](https://www.prisma.io/docs)
- **SQLite**: [https://www.sqlite.org/docs.html](https://www.sqlite.org/docs.html)
- **PostgreSQL**: [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/)
- **Next.js**: [https://nextjs.org/docs](https://nextjs.org/docs)
