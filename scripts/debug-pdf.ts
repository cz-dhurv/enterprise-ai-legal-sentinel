
const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const PDF_PATH = path.join(process.cwd(), 'startup/Acts/the_constitution_of_india.pdf');

async function debug() {
    if (fs.existsSync(PDF_PATH)) {
        console.log(`File exists. Size: ${fs.statSync(PDF_PATH).size}`);
    } else {
        console.error('File NOT found at:', PDF_PATH);
        return;
    }

    try {
        const dataBuffer = fs.readFileSync(PDF_PATH);
        const data = await pdf(dataBuffer);
        console.log(`Text length: ${data.text.length}`);
        console.log('--- First 200 chars ---');
        console.log(data.text.substring(0, 200));
    } catch (e: any) {
        console.error('Error parsing:', e);
    }
}

debug();

export { }; // Treat as module
