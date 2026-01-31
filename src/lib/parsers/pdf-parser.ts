'use client';

import * as pdfjsLib from 'pdfjs-dist';

// Set up the worker
if (typeof window !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
}

export interface PDFParseResult {
    text: string;
    pageCount: number;
    pages: string[];
}

export async function parsePDF(file: File): Promise<PDFParseResult> {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    const pdf = await pdfjsLib.getDocument({ data: uint8Array }).promise;
    const pageCount = pdf.numPages;
    const pages: string[] = [];

    for (let i = 1; i <= pageCount; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
            .map((item: any) => item.str)
            .join(' ');
        pages.push(pageText);
    }

    const text = pages.join('\n\n--- Page Break ---\n\n');

    return {
        text,
        pageCount,
        pages
    };
}
