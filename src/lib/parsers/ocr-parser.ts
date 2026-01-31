'use client';

import Tesseract from 'tesseract.js';

export interface OCRParseResult {
    text: string;
    confidence: number;
}

export async function parseImageOCR(
    file: File,
    onProgress?: (progress: number) => void
): Promise<OCRParseResult> {
    const imageUrl = URL.createObjectURL(file);

    try {
        const result = await Tesseract.recognize(
            imageUrl,
            'eng', // Primary language
            {
                logger: (m) => {
                    if (m.status === 'recognizing text' && onProgress) {
                        onProgress(m.progress * 100);
                    }
                }
            }
        );

        return {
            text: result.data.text,
            confidence: result.data.confidence
        };
    } finally {
        URL.revokeObjectURL(imageUrl);
    }
}

export async function parsePDFWithOCR(
    file: File,
    onProgress?: (progress: number) => void
): Promise<OCRParseResult> {
    // For scanned PDFs, we need to convert pages to images first
    // This is a simplified version - in production, you'd use pdf.js to render pages
    // and then OCR each rendered image

    // For now, we'll indicate that OCR is needed
    return {
        text: '[OCR processing not available for this PDF. Please upload a text-based PDF or an image.]',
        confidence: 0
    };
}
