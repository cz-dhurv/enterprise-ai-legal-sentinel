'use client';

import mammoth from 'mammoth';

export interface WordParseResult {
    text: string;
    html: string;
}

export async function parseWord(file: File): Promise<WordParseResult> {
    const arrayBuffer = await file.arrayBuffer();

    // Extract raw text
    const textResult = await mammoth.extractRawText({ arrayBuffer });

    // Also get HTML for potential structural analysis
    const htmlResult = await mammoth.convertToHtml({ arrayBuffer });

    return {
        text: textResult.value,
        html: htmlResult.value
    };
}
