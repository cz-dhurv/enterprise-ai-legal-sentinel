# AI Legal Sentinel - Project Report

## 1. Project Architecture
The **AI Legal Sentinel** is built as a modern web application using a **Next.js** framework (App Router architecture). It leverages a serverless architecture for scalability and ease of deployment.
*   **Client Layer**: React components for interactive UI (File Upload, Risk Gauge, Analysis Results).
*   **Service Layer**: Next.js Server Actions handle business logic, including OCR processing and AI prompt engineering.
*   **Data Layer**: Prisma ORM with SQLite (local) / PostgreSQL (production) for storing user data and analysis history.
*   **AI Layer**: Integration with Google Gemini API for natural language understanding and legal analysis.

## 2. How Project Works
1.  **Input**: User creates an account and uploads a legal document (PDF/Image/DOCX) or pastes text.
2.  **Processing**: The system performs OCR (if needed) to extract raw text.
3.  **Analysis**: The extracted text is sent to the Gemini AI model with a specialized legal prompt system.
4.  **Output**: The AI returns a structured analysis identifying clauses (Non-compete, Indemnity, etc.), assigning risk scores (Low/Medium/High), and providing actionable advice in plain English ("ELI5").
5.  **Storage**: The results are saved to the user's dashboard for future reference.

## 3. Problem Statement
**Domain**: Legal Technology (LegalTech) / Social Justice.
**Problem Description**: Freelancers, gig workers, and small business owners in India often sign complex contracts without understanding the legal implications, leading to exploitation, withheld payments, and unfair liability. Professional legal counsel is often too expensive for them.
**Target Users**: Freelancers, Independent Contractors, SME Owners, Startup Founders in India.

## 4. Proposed Solution
**Overview**: An AI-powered "Legal Companion" that acts as a first line of defense. It reads contracts and explains them in simple terms.
**How it Solves the Problem**: It instantly highlights "red flags" (e.g., unlimited liability, unpaid overtime) and explains *why* they are dangerous, referencing relevant Indian laws (e.g., Indian Contract Act, 1872).
**Uniqueness/Innovation**: Unlike generic summarizers, this tool is **context-aware** of Indian Law and focuses specifically on **risk protection** for the weaker party in a contract. It also features a "Knowledge Base" to keep users informed.

## 5. Technology Stack
*   **Frontend**: 
    *   **Next.js 14** (React Framework)
    *   **TypeScript** (Type safety)
    *   **Tailwind CSS** (Styling)
    *   **Framer Motion** (Animations)
*   **Backend**: 
    *   **Next.js Server Actions** (API Layer)
    *   **Auth.js (NextAuth v5)** (Secure User Authentication)
*   **Database**: 
    *   **SQLite** (Primary Database for User Data & Analyses)
    *   **Prisma ORM** (Type-safe Database Access)
*   **Tools / APIs**: 
    *   **Google Gemini API** (LLM for Analysis)
    *   **Tesseract.js** (OCR for images)
    *   **PDF.js** (PDF parsing)
    *   **Mammoth** (DOCX parsing)

## 6. Technical Approach
**User Flow**:
Landing Page -> Sign Up/Login -> Dashboard -> Upload Document -> processing Loop -> View Analysis -> Export/Save.
**System Components**:
*   `DocumentParser`: Abstracted interface for handling different file types.
*   `RiskAnalyzer`: Core logic engine that constructs prompts for Gemini.
*   `KnowledgeBase`: Vector/Keyword search for Indian legal codes.
**Data Flow**: 
User File -> Browser -> Server (Buffer) -> Parser -> Text -> LLM -> JSON Response -> Database (Prisma) -> UI -> User Dashboard.

## 7. Feasibility and Viability
**Technical Feasibility**: High. The core technologies (Next.js, LLMs) are mature. The "prompt engineering" is the key IP, which has been tested and proven effective for legal text summarization.
**Resource Feasibility**: High. The project runs on standard cloud infrastructure (Vercel) and uses credits-based AI APIs, making it cost-effective to scale.
**Operational Feasibility**: The system is self-serve. Maintenance involves updating the "Knowledge Base" with new laws and monitoring API usage.

## 8. Impact and Benefits
**Beneficiaries**:
*   **Freelancers**: Avoid bad contracts, save money on legal fees.
*   **Startups**: Faster deal closure by understanding terms quickly.
**Real-world Applications**:
*   Reviewing Offer Letters.
*   Checking Freelance Service Agreements.
*   Validating Rental Agreements.
**Social / Technical Impact**:
*   **Social**: democratizes access to legal literacy; prevents exploitation of the gig workforce.
*   **Technical**: Demonstrates the practical application of LLMs in high-stakes domains with guardrails (referencing specific laws).

## 9. Conclusion
**Summary**: The AI Legal Sentinel bridges the gap between complex legal jargon and the common man. By combining OCR, Generative AI, and a robust database of Indian Law, it empowers users to sign contracts with confidence.
**Why it stands out**: It's not just a "summarizer"—it's a **risk detector** and **educator**. It doesn't just say what the contract says; it tells you *what to watch out for* and *what your rights are*.

## 10. References & Links
*   **Next.js Documentation**: https://nextjs.org
*   **Google AI Studio (Gemini)**: https://ai.google.dev
*   **Prisma ORM**: https://www.prisma.io
*   **Indian Contract Act, 1872**: [Legislative Department](https://lddashboard.legislative.gov.in)
