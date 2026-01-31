# AI Legal Sentinel - Presentation Script (5-10 Minutes)

## Slide 1: Title & Hook (1 Minute)
**"Hi everyone, I'm [Your Name], and this is AI Legal Sentinel: An AI-Powered Defense Lawyer for India's Gig Economy."**

*   **The Problem:** Freelancers and gig workers are essentially "micro-businesses" but lack a legal department. They sign complex contracts daily that contain exploitative clauses—non-competes, forced labor terms, and indefinite payment cycles.
*   **The Reality:** Hiring a lawyer for every ₹50k contract is impossible. Result? They sign blindly and get exploited.

## Slide 2: The Solution (2 Minutes)
**"We built AI Legal Sentinel to democratize high-end legal analysis."**

It's not just a "summary tool." It's an **AI Agent** designed to act as a **Defense Lawyer**.
*   **Persona:** It doesn't just "read" the contract; it fights for you. It flags risks, cites laws, and tells you exactly what to say to negotiate.
*   **Knowledge Base:** It's grounded in **The Constitution of India** and the **Indian Contract Act**, ensuring its advice is legally sound, not just generic AI text.
*   **Trust Layer:** It verifies who you are dealing with by checking GSTINs, Corporate IDs (CIN), and email legitimacy.

## Slide 3: Technical Architecture (How it Works) (3 Minutes)
**"Under the hood, we use a multi-layered analysis pipeline."**

1.  **Ingestion Layer:**
    *   User drags & drops a PDF, DOCX, or Image.
    *   We use OCR and text extractors (`pdf-parse`, `mammoth`) to digitize the content locally.

2.  **Knowledge Retrieval (RAG-Lite):**
    *   Before sending data to the AI, we analyze the text keywords.
    *   We query our database (`Prisma/SQLite`) for relevant **Constitution Articles** (e.g., Article 19: Right to Profession, Article 23: Forced Labor).
    *   We inject these specific laws into the AI's context window.

3.  **Verification Engine:**
    *   Parallel to text analysis, we run regex-based validators.
    *   **GSTIN/CIN Check:** Validates the structure of tax and corporate IDs.
    *   **Domain Analysis:** Checks if the client is using a generic email (gmail.com) or a professional domain.

4.  **The Brain (Google Gemini 1.5 Flash):**
    *   We send the *Contract Constraints* + *Legal Context* + *Verified Metadata* to Google Gemini.
    *   **System Prompting:** We instruct Gemini to adopt the persona of a zealous advocate, assigning "Risk Scores" (0-100) and explaining complex legalese in simple terms ("ELI5").

## Slide 4: Real-World Usage (Demo Walkthrough) (2-3 Minutes)
**"Let me show you a live demo."**

*   *Open the deployed app / Localhost.*
*   **Scenario:** A video editor gets a contract from a new agency.
*   **Action:** Upload `01_AI_ML_Project_Contract.docx` (from our Sample folder).
    *   **Highlight 1 (Company Credibility):** "Immediately, you see the 'Company Credibility' badges. The GSTIN is valid, and the email is professional. This builds initial trust."
    *   **Highlight 2 (The Risk):** "But look at the Risk Score. It's **HIGH (85/100)**."
    *   **Highlight 3 (Constitution Defense):** "The AI flags the 'Non-Compete' clause. It doesn't just say 'it's bad'. It cites **Article 19(1)(g)** of the Constitution and **Section 27** of the Contract Act, stating this restriction is VOID in India."
    *   **Highlight 4 (Actionable Advice):** "It generates a counter-offer email for the user to copy-paste."

## Slide 5: Future & Impact (1 Minute)
**"AI Legal Sentinel bridges the gap between 'Legal Rights' and 'Legal Access'."**

*   **Current Status:** Functional MVP with Constitution integration, Company Verification, and 5 distinct abuse-pattern detectors.
*   **Future:** Integration with real-time court case precedents and a 'Gig-Score' database for client reputation.
*   **Closing:** "We are empowering the 15 million+ freelancers in India to sign contracts with confidence."

**"Thank you!"**
