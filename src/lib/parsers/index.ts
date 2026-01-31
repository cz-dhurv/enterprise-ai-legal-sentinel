'use client';

import { parsePDF } from './pdf-parser';
import { parseWord } from './word-parser';
import { parseImageOCR } from './ocr-parser';
import type { ParsedDocument } from '@/lib/types';

export type FileType = 'pdf' | 'docx' | 'image' | 'unknown';

export function detectFileType(file: File): FileType {
    const extension = file.name.split('.').pop()?.toLowerCase();
    const mimeType = file.type.toLowerCase();

    if (extension === 'pdf' || mimeType === 'application/pdf') {
        return 'pdf';
    }

    if (
        extension === 'docx' ||
        mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
        return 'docx';
    }

    if (
        ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'tiff'].includes(extension || '') ||
        mimeType.startsWith('image/')
    ) {
        return 'image';
    }

    return 'unknown';
}

export async function parseDocument(
    file: File,
    onProgress?: (progress: number, stage: string) => void
): Promise<ParsedDocument> {
    const fileType = detectFileType(file);

    if (fileType === 'unknown') {
        throw new Error('Unsupported file type. Please upload a PDF, DOCX, or image file.');
    }

    onProgress?.(10, 'Detecting file type...');

    let text = '';
    let pageCount: number | undefined;

    try {
        switch (fileType) {
            case 'pdf':
                onProgress?.(20, 'Parsing PDF...');
                const pdfResult = await parsePDF(file);
                text = pdfResult.text;
                pageCount = pdfResult.pageCount;

                // Check if PDF has actual text or might need OCR
                if (text.trim().length < 100 && pageCount > 0) {
                    onProgress?.(50, 'PDF appears to be scanned, may need OCR...');
                    // In a production app, we'd do OCR here
                }
                break;

            case 'docx':
                onProgress?.(20, 'Parsing Word document...');
                const wordResult = await parseWord(file);
                text = wordResult.text;
                break;

            case 'image':
                onProgress?.(20, 'Running OCR on image...');
                const ocrResult = await parseImageOCR(file, (p) => {
                    onProgress?.(20 + (p * 0.6), 'Running OCR...');
                });
                text = ocrResult.text;
                break;
        }

        onProgress?.(90, 'Document parsed successfully');

        // Validate that we got meaningful text
        if (!text || text.trim().length < 50) {
            throw new Error('Could not extract meaningful text from the document. Please ensure the document contains readable text.');
        }

        return {
            text: text.trim(),
            pageCount,
            fileName: file.name,
            fileType: fileType === 'image' ? 'image' : fileType
        };
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Failed to parse document. Please try a different file.');
    }
}

export { parsePDF } from './pdf-parser';
export { parseWord } from './word-parser';
export { parseImageOCR } from './ocr-parser';
