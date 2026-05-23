# Fullstack ORM Template

A comprehensive Node.js backend application built with **Express.js**, **Prisma ORM**, and **PostgreSQL**. This project demonstrates best practices for building scalable REST APIs with proper database management and TypeScript support.

## 📚 Project Overview

This is an educational project developed during the **ORM Module** of the **Rocketseat Fullstack Course**, showcasing how to build a robust backend application with an Object-Relational Mapping (ORM) approach using Prisma, one of the most modern and developer-friendly ORMs in the Node.js ecosystem.

The application manages users and their questions through a well-structured RESTful API with proper data relationships and validation.

## 🎯 Key Features

- **Express.js Server**: Lightweight and flexible web framework
- **Prisma ORM**: Modern database toolkit with type-safe queries
- **PostgreSQL**: Robust relational database
- **TypeScript**: Full type safety and better developer experience
- **Async/Await Pattern**: Clean and readable asynchronous code
- **Error Handling**: Global error handling middleware
- **Database Migrations**: Version-controlled schema changes
- **Database Seeding**: Easy data population for development

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Express.js** | ^4.21.0 | Web framework |
| **Prisma** | ^5.19.1 | ORM & Database toolkit |
| **PostgreSQL** | Latest | Relational database |
| **TypeScript** | ^5.6.2 | Language & type safety |
| **Node.js** | 18+ | JavaScript runtime |
| **tsx** | ^4.19.1 | TypeScript execution |

## 📦 Project Structure

```
fullstack-orm-template/
├── prisma/
│   ├── schema.prisma              # Database schema definition
│   ├── seed.ts                    # Database seeding script
│   ├── migrations/                # Database migration files
│   │   ├── migration_lock.toml
│   │   ├── 20260521134059_create_table_users/
│   │   ├── 20260521182142_create_table_questions/
│   │   └── 20260523155646_relations/
│
├── src/
│   ├── server.ts                  # Express app configuration
│   ├── prisma.ts                  # Prisma client initialization
│   ├── controllers/               # Business logic layer
│   │   ├── users-controller.ts
│   │   └── questions-controller.ts
│   └── routes/                    # API endpoint definitions
│       ├── index.ts
│       ├── users-routes.ts
│       └── questions-routes.ts
│
├── package.json                   # Project dependencies
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🗄️ Database Schema

### User Model
Represents application users with unique email identification.

```prisma
model User {
  id        String       @id @default(uuid())
  name      String
  email     String       @unique
  questions Question[]
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `name` | String | User's full name |
| `email` | String | Unique email address |
| `questions` | Relation | One-to-many relationship with Questions |

### Question Model
Represents questions created by users with timestamps.

```prisma
model Question {
  id        String   @id @default(uuid())
  title     String   @unique
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  userId    String
  user      User     @relation(fields: [userId], references: [id])
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `title` | String | Question title |
| `content` | String | Question content/body |
| `createdAt` | DateTime | Creation timestamp (auto-generated) |
| `updatedAt` | DateTime | Last update timestamp (auto-updated) |
| `userId` | UUID | Foreign key to User |
| `user` | Relation | Many-to-one relationship with User |

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fullstack-orm-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   Create a `.env` file in the project root with your database configuration:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/fullstack_orm_db"
   ```

4. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

5. **Seed the database (optional)**
   ```bash
   npx prisma db seed
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:3333`

## 📋 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the development server with hot-reload using tsx watch |
| `npx prisma migrate dev` | Create and apply database migrations |
| `npx prisma db seed` | Run the seed script to populate database |
| `npx prisma studio` | Open Prisma Studio (visual database editor) |
| `npx prisma migrate reset` | Reset database and reapply all migrations |

## 🔌 API Endpoints

### Users Routes

#### Get All Users
```http
GET /users
```
Returns a list of all users.

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com"
  }
]
```

#### Create User
```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response:** `201 Created`

#### Get User by ID
```http
GET /users/:id
```
Returns a specific user by ID.

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

### Questions Routes

#### Get All Questions
```http
GET /questions
```
Returns a list of all questions. Supports optional filtering by title (case-insensitive).

**Query Parameters:**
- `title` (optional): Filter questions by title

**Example:**
```http
GET /questions?title=prisma
```

**Response:**
```json
[
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "title": "How to use Prisma?",
    "content": "I want to learn Prisma ORM...",
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "createdAt": "2026-05-23T10:30:00.000Z",
    "updatedAt": "2026-05-23T10:30:00.000Z"
  }
]
```

#### Create Question
```http
POST /questions
Content-Type: application/json

{
  "title": "How to use Prisma?",
  "content": "I want to learn Prisma ORM...",
  "user_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Response:** `201 Created`

#### Update Question
```http
PUT /questions/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Response:**
```json
{}
```

#### Delete Question
```http
DELETE /questions/:id
```

**Response:** `200 OK`

## 🔑 Key Concepts & Learning Points

### 1. **ORM (Object-Relational Mapping)**
Prisma provides an abstraction layer between your code and the database, allowing you to work with databases using objects instead of raw SQL queries.

### 2. **Database Relations**
The project demonstrates a **one-to-many relationship** between Users and Questions:
- One user can have multiple questions
- Each question belongs to exactly one user

### 3. **Type Safety with TypeScript**
Prisma generates type-safe client code automatically from your schema, preventing runtime errors and providing excellent IDE support.

### 4. **Migrations**
Database schema changes are tracked through migrations, ensuring consistent database state across different environments.

### 5. **Controllers Pattern**
Business logic is separated into controller classes, following the MVC (Model-View-Controller) architectural pattern.

### 6. **Express Error Handling**
Global error middleware catches async errors throughout the application, providing consistent error responses.

## 📝 Example Usage

### Creating a User with Questions

1. Create a user:
```bash
curl -X POST http://localhost:3333/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith", "email": "jane@example.com"}'
```

2. Create a question for that user:
```bash
curl -X POST http://localhost:3333/questions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "What is TypeScript?",
    "content": "I want to understand TypeScript fundamentals",
    "user_id": "<user-id-from-step-1>"
  }'
```

3. Retrieve all questions:
```bash
curl http://localhost:3333/questions
```

4. Search for questions by title:
```bash
curl "http://localhost:3333/questions?title=typescript"
```

## 🐛 Debugging

### Using Prisma Studio

Prisma Studio is a visual editor for your database. Open it with:

```bash
npx prisma studio
```

This will launch an interactive web interface to browse and edit your data.

### Database Logs

The application is configured to log all Prisma queries. Check the console output to see SQL queries being executed:

```typescript
const prisma = new PrismaClient({
  log: ["query"],
})
```

## 🔧 Configuration

### TypeScript Configuration
The project uses a custom TypeScript configuration with path aliases configured in `tsconfig.json`:

```typescript
import { prisma } from '@/prisma'  // @ = src/
```

### Database Connection
Database connection is managed through the `DATABASE_URL` environment variable. Ensure it's properly formatted:

```
postgresql://user:password@localhost:5432/database_name
```

## 📚 Learning Resources

- **Prisma Documentation**: https://www.prisma.io/docs/
- **Express.js Guide**: https://expressjs.com/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **PostgreSQL Tutorial**: https://www.postgresql.org/docs/

## 🎓 Course Information

This project was developed as part of the **ORM Module** in the **Rocketseat Fullstack Course**. Rocketseat is a top-tier development education platform providing high-quality courses in modern web development.

- **Course**: Fullstack Development
- **Module**: ORM (Object-Relational Mapping)
- **Platform**: Rocketseat

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🤝 Contributing

This is an educational project created for learning purposes during the Rocketseat course. Feel free to fork and modify it for your learning journey.

## 📞 Support

For issues, questions, or suggestions related to the Rocketseat course, visit:
- **Rocketseat**: https://www.rocketseat.com.br/

---

**Happy Coding! 🚀**

*Last updated: May 23, 2026*
