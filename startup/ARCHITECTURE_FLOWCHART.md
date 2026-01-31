# Project Architecture Flowchart

This flowchart illustrates the data flow and component interaction within the AI Legal Sentinel application.

```mermaid
graph TD
    %% Actors and External Systems
    User([User])
    Gemini[Google Gemini API]
    
    %% Frontend Layer
    subgraph Client_Side ["Frontend (Next.js Client)"]
        UI[User Interface / Dashboard]
        Upload[FileUpload Component]
        AuthUI[Login / Signup Forms]
    end

    %% Backend Layer
    subgraph Server_Side ["Server Layer (Next.js Server Actions)"]
        Auth[NextAuth.js Authentication]
        Parser[Document Parser (PDF/OCR)]
        Analyzer[Risk Analyzer Logic]
        DB_Actions[Database Actions]
    end

    %% Database Layer
    subgraph Data_Layer ["Persistence"]
        SQLite[(SQLite Database)]
        Prisma[Prisma ORM]
    end

    %% Relationships
    User -->|Visits| UI
    User -->|Uploads Document| Upload
    User -->|Credentials| AuthUI
    
    AuthUI -->|Authenticate| Auth
    Auth -->|Verify| Prisma
    Prisma -->|Query| SQLite
    
    Upload -->|File Data| Parser
    Parser -->|Extracted Text| Analyzer
    
    Analyzer -->|Prompt + Text| Gemini
    Gemini -->|Legal Analysis JSON| Analyzer
    
    Analyzer -->|Save Result| DB_Actions
    DB_Actions -->|Create Record| Prisma
    
    UI -->|Fetch History| DB_Actions
```

## Description of Flow
1.  **Authentication**: User logs in; NextAuth verifies credentials against the SQLite database via Prisma.
2.  **Document Upload**: User uploads a contract (PDF/DOCX/Image).
3.  **Processing**: The server parses the file content (using PDF.js, Mammoth, or Tesseract).
4.  **AI Analysis**: The extracted text is processed by logic that constructs a prompt for the Google Gemini API.
5.  **Result Generation**: Gemini returns a JSON analysis of risks and clauses.
6.  **Persistence**: The result is saved to the local SQLite database linked to the user.
7.  **Display**: The dashboard fetches and displays the analysis.
