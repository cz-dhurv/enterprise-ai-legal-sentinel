
import * as fs from "fs";
import * as path from "path";
import * as mammoth from "mammoth";
import { verifyCompanyDetails } from "../src/lib/verification/company-validator";

const SAMPLES_DIR = path.join(process.cwd(), "Sample contract");

async function testContract(filename: string) {
    const filePath = path.join(SAMPLES_DIR, filename);
    console.log(`\nTesting ${filename}...`);

    if (!fs.existsSync(filePath)) {
        console.error("File not found!");
        return;
    }

    try {
        const buffer = fs.readFileSync(filePath);
        const result = await mammoth.extractRawText({ buffer });
        const text = result.value;

        console.log("Text extracted. Running verification...");
        const analysis = verifyCompanyDetails(text);

        console.log("--- Analysis Result ---");
        console.log(`Trust Score: ${analysis.trustScore}/100`);

        if (analysis.gstin) {
            console.log(`GSTIN: ${analysis.gstin.value} [${analysis.gstin.isValid ? 'VALID' : 'INVALID'}] - ${analysis.gstin.message}`);
        } else {
            console.log("GSTIN: Not Found");
        }

        if (analysis.cin) {
            console.log(`CIN: ${analysis.cin.value} [${analysis.cin.isValid ? 'VALID' : 'INVALID'}] - ${analysis.cin.message}`);
        } else {
            console.log("CIN: Not Found");
        }

        if (analysis.email) {
            console.log(`Email: ${analysis.email.value} [${analysis.email.isProfessional ? 'PROFESSIONAL' : 'PUBLIC'}] - ${analysis.email.message}`);
        } else {
            console.log("Email: Not Found");
        }

    } catch (error) {
        console.error("Error processing file:", error);
    }
}

async function runTests() {
    // Test a good one
    await testContract("01_AI_ML_Project_Contract.docx");

    // Test one with maybe less details if any (Social Media one has email/deposit, simpler)
    await testContract("05_Social_Media_Management.docx");
}

runTests();
