# AI Legal Sentinel - Complete Build Guide

> **Project Overview**: AI Legal Sentinel is a privacy-first web application designed to help Indian freelancers and small businesses analyze legal contracts, identify risks, and receive actionable legal guidance powered by Google's Gemini AI.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Technology Stack](#technology-stack)
3. [Project Architecture](#project-architecture)
4. [Environment Setup](#environment-setup)
5. [Installation Steps](#installation-steps)
6. [Database Configuration](#database-configuration)
7. [Running the Application](#running-the-application)
8. [Project Structure](#project-structure)
9. [Key Features Implementation](#key-features-implementation)
10. [API Endpoints](#api-endpoints)
11. [Troubleshooting](#troubleshooting)
12. [Deployment](#deployment)

---

## Prerequisites

Before building this project, ensure you have the following installed:

- **Node.js**: Version 18.x or higher ([Download](https://nodejs.org/))
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))
- **Google Gemini API Key**: Required for AI functionality ([Get API Key](https://makersuite.google.com/app/apikey))

### System Requirements

- **OS**: Windows 10/11, macOS, or Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 500MB free space
- **Internet**: Required for API calls and package installation

---

## Technology Stack

### Frontend
- **Next.js 14.2.21**: React framework with App Router
- **React 18.3.1**: UI library
- **TypeScript 5.7.3**: Type-safe JavaScript
- **Vanilla CSS**: Custom styling for premium UI/UX

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **NextAuth.js 5.0**: Authentication system
- **Prisma 5.22.0**: ORM for database operations
- **SQLite**: Development database (easily switchable to PostgreSQL/MySQL)

### AI & Processing
- **Google Generative AI (@google/generative-ai)**: Gemini API integration
- **PDF Processing**: `pdf-parse`, `pdfjs-dist`
- **Document Processing**: `mammoth` (DOCX), `docx` (generation)
- **OCR**: `tesseract.js` for image-based text extraction

### Security & Validation
- **bcryptjs**: Password hashing
- **Zod 4.3.6**: Schema validation
- **Custom validators**: GSTIN, CIN, email verification

---

## Project Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Browser                        │
│  (Next.js Frontend - React Components + TypeScript)         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js App Router                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  API Routes  │  │  Middleware  │      │
│  │  (UI/UX)     │  │  (Backend)   │  │   (Auth)     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────────┬────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   Prisma    │  │  Gemini AI  │  │   File      │
│   ORM       │  │   API       │  │  Processing │
└──────┬──────┘  └─────────────┘  └─────────────┘
       │
       ▼
┌─────────────┐
│   SQLite    │
│  Database   │
└─────────────┘
```

### Database Schema

The application uses 4 main models:

1. **User**: Authentication and user management
2. **Analysis**: Contract analysis results
3. **Clause**: Individual clause analysis within contracts
4. **LawArticle**: Knowledge base for legal articles and laws

---

## Environment Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd ha
```

### 2. Create Environment File

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL="file:./dev.db"

# Authentication Secret (Generate a secure random string)
AUTH_SECRET="your-secure-random-string-here"

# Google Gemini API Key
GEMINI_API_KEY="your-gemini-api-key-here"

# Optional: Email Service (if implementing email OTP)
RESEND_API_KEY="your-resend-api-key"
```

#### Generating AUTH_SECRET

Run this command to generate a secure secret:

```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

#### Getting GEMINI_API_KEY

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

---

## Installation Steps

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages from `package.json`:
- Next.js and React
- Prisma and database tools
- AI and document processing libraries
- Authentication packages
- TypeScript and development tools

### Step 2: Set Up Prisma Database

Initialize and migrate the database:

```bash
# Generate Prisma Client
npx prisma generate

# Create database and apply migrations
npx prisma db push

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

### Step 3: Seed Initial Data (Optional)

If you want to populate the knowledge base with initial legal articles:

```bash
# Create a seed script or manually add data via Prisma Studio
npx prisma studio
```

---

## Database Configuration

### Default Configuration (SQLite)

The project uses SQLite by default for easy setup:

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

### Switching to PostgreSQL (Production)

For production, switch to PostgreSQL:

1. **Update `prisma/schema.prisma`**:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. **Update `.env`**:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/legal_sentinel"
```

3. **Run migrations**:

```bash
npx prisma migrate dev --name init
```

### Database Models Overview

#### User Model
- Stores user credentials (email, hashed password)
- One-to-many relationship with Analysis

#### Analysis Model
- Stores contract analysis results
- Links to User and contains multiple Clauses
- Fields: content, overallScore, riskLevel, summary, documentName

#### Clause Model
- Individual clause analysis within a contract
- Fields: type, originalText, explanation, whatToDo, riskLevel

#### LawArticle Model
- Knowledge base for legal articles
- Fields: title, section, description, keywords

---

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint for code quality checks |

---

## Project Structure

```
ha/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migration files
│
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── api/              # API route handlers
│   │   │   ├── analyze/      # Contract analysis endpoint
│   │   │   ├── auth/         # Authentication endpoints
│   │   │   ├── chat/         # AI chat endpoint
│   │   │   └── knowledge-base/ # Knowledge base CRUD
│   │   ├── analyze/          # Analysis page
│   │   ├── chat/             # Chat interface
│   │   ├── dashboard/        # User dashboard
│   │   ├── knowledge-base/   # Knowledge base management
│   │   ├── login/            # Login page
│   │   ├── signup/           # Signup page
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   │
│   ├── components/           # React components
│   │   ├── auth/            # Authentication components
│   │   ├── chat/            # Chat UI components
│   │   └── ui/              # Reusable UI components
│   │
│   ├── lib/                 # Utility libraries
│   │   ├── ai/             # AI integration (Gemini)
│   │   ├── auth/           # Auth configuration
│   │   ├── db/             # Database utilities
│   │   ├── parsers/        # Document parsers (PDF, DOCX)
│   │   └── verification/   # Company validators (GSTIN, CIN)
│   │
│   └── styles/             # CSS stylesheets
│
├── startup/                # Project documentation
│   ├── PROJECT_BUILD_GUIDE.md
│   ├── DETAILED_PROJECT_REPORT.md
│   ├── ARCHITECTURE_FLOWCHART.md
│   └── ...
│
├── .env                    # Environment variables
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

---

## Key Features Implementation

### 1. Contract Analysis

**Location**: `src/app/api/analyze/route.ts`

**Flow**:
1. User uploads PDF/DOCX contract
2. Document is parsed using `pdf-parse` or `mammoth`
3. Text is sent to Gemini AI for analysis
4. AI identifies risky clauses and provides explanations
5. Company details (GSTIN, CIN, email) are validated
6. Results are stored in database and returned to user

**Key Files**:
- `src/lib/parsers/pdf-parser.ts` - PDF text extraction
- `src/lib/parsers/docx-parser.ts` - DOCX text extraction
- `src/lib/verification/company-validator.ts` - GSTIN/CIN validation
- `src/lib/ai/gemini.ts` - AI integration

### 2. AI Chat Assistant

**Location**: `src/app/api/chat/route.ts`

**Features**:
- Context-aware legal guidance
- RAG (Retrieval-Augmented Generation) with knowledge base
- Streaming responses for better UX
- Session management

**Key Files**:
- `src/components/chat/chat-interface.tsx` - Chat UI
- `src/lib/ai/gemini.ts` - AI client

### 3. Authentication System

**Location**: `src/lib/auth/auth.config.ts`

**Features**:
- Email/password authentication
- Session management with NextAuth.js
- Protected routes via middleware
- Password hashing with bcryptjs

**Key Files**:
- `src/app/api/auth/[...nextauth]/route.ts` - Auth API
- `src/components/auth/login-form.tsx` - Login UI
- `src/components/auth/signup-form.tsx` - Signup UI

### 4. Knowledge Base

**Location**: `src/app/knowledge-base/page.tsx`

**Features**:
- Upload legal articles and laws
- CRUD operations for law articles
- Search and filter functionality
- Integration with RAG system

**Key Files**:
- `src/app/api/knowledge-base/route.ts` - CRUD API

### 5. Company Verification

**Location**: `src/lib/verification/company-validator.ts`

**Regex Patterns**:
- **GSTIN**: `/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/`
- **CIN**: `/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}PLC[0-9]{6}$/`
- **Email**: `/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/`

**Features**:
- Validates Indian company registration numbers
- Checks email domain professionalism
- Calculates trust score based on findings

---

## API Endpoints

### Authentication

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/signup` | POST | Create new user account |
| `/api/auth/[...nextauth]` | POST | NextAuth.js authentication |

### Contract Analysis

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/analyze` | POST | Analyze uploaded contract |
| `/api/analyze/[id]` | GET | Retrieve analysis by ID |

### Chat

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/chat` | POST | Send message to AI assistant |

### Knowledge Base

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/knowledge-base` | GET | List all articles |
| `/api/knowledge-base` | POST | Create new article |
| `/api/knowledge-base/[id]` | PUT | Update article |
| `/api/knowledge-base/[id]` | DELETE | Delete article |

---

## Troubleshooting

### Common Issues

#### 1. "MissingSecret" Error

**Problem**: `AUTH_SECRET` not defined

**Solution**:
```bash
# Generate a secret and add to .env
echo "AUTH_SECRET=$(openssl rand -base64 32)" >> .env
```

#### 2. Database Connection Error

**Problem**: Prisma can't connect to database

**Solution**:
```bash
# Reset database
npx prisma db push --force-reset

# Regenerate Prisma Client
npx prisma generate
```

#### 3. Gemini API Errors

**Problem**: AI requests failing

**Solution**:
- Verify `GEMINI_API_KEY` in `.env`
- Check API quota at [Google AI Studio](https://makersuite.google.com/)
- Ensure internet connection is stable

#### 4. PDF Parsing Fails

**Problem**: Cannot extract text from PDF

**Solution**:
- Ensure PDF is text-based (not scanned image)
- For scanned PDFs, OCR will be used (slower)
- Check file size limits (default: 10MB)

#### 5. Build Errors

**Problem**: TypeScript compilation errors

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

---

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**:
- Visit [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables (GEMINI_API_KEY, AUTH_SECRET, DATABASE_URL)
- Deploy

3. **Configure Database**:
- Switch to PostgreSQL (see Database Configuration)
- Use Vercel Postgres or external provider

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t legal-sentinel .
docker run -p 3000:3000 --env-file .env legal-sentinel
```

### Environment Variables for Production

```env
# Production Database (PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# Secure Auth Secret
AUTH_SECRET="production-secure-random-string"

# Gemini API Key
GEMINI_API_KEY="your-production-api-key"

# Base URL
NEXTAUTH_URL="https://yourdomain.com"
```

---

## Development Best Practices

### 1. Code Quality

- Run `npm run lint` before committing
- Use TypeScript strict mode
- Follow Next.js conventions

### 2. Security

- Never commit `.env` file
- Use environment variables for secrets
- Implement rate limiting for API routes
- Validate all user inputs with Zod

### 3. Performance

- Optimize images with Next.js Image component
- Use React Server Components where possible
- Implement caching for AI responses
- Lazy load heavy components

### 4. Testing

```bash
# Add testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom jest

# Run tests
npm test
```

---

## Additional Resources

- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **Prisma Documentation**: [prisma.io/docs](https://www.prisma.io/docs)
- **Gemini API Guide**: [ai.google.dev](https://ai.google.dev)
- **NextAuth.js Guide**: [next-auth.js.org](https://next-auth.js.org)

---

## Support & Contribution

### Getting Help

- Check existing documentation in `/startup` folder
- Review error logs in console
- Search GitHub issues

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## License

This project is built for educational and commercial purposes. Please ensure compliance with all third-party API terms of service.

---

## Project Maintainers

- **Project Name**: AI Legal Sentinel for India
- **Version**: 0.1.0
- **Last Updated**: January 2026

---

**Happy Building! 🚀**

For detailed architecture and business model, refer to other documents in the `/startup` folder.
