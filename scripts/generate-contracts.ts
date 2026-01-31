
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } from "docx";
import * as fs from "fs";
import * as path from "path";

const OUTPUT_DIR = path.join(process.cwd(), "Sample contract");

// Ensure directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

interface ContractData {
    filename: string;
    title: string;
    company: {
        name: string;
        address: string;
        gstin: string;
        email: string;
        phone: string;
    };
    contractor: {
        name: string;
        address: string;
    };
    meta: {
        date: string;
        payment: string;
        duration: string;
    };
    sections: { heading: string; content: string }[];
}

const contracts: ContractData[] = [
    {
        filename: "01_AI_ML_Project_Contract.docx",
        title: "AI & Machine Learning Development Agreement",
        company: {
            name: "Neural Nexus Solutions Pvt. Ltd.",
            address: "123 Silicon Valley Way, Cyber City, Bangalore, KA 560100",
            gstin: "29AAAAA0000A1Z5",
            email: "legal@neuralnexus.ai",
            phone: "+91 80 1234 5678"
        },
        contractor: {
            name: "Rahul Sharma (Freelance AI Engineer)",
            address: "45 Code Lane, Pune, MH 411001"
        },
        meta: {
            date: "October 15, 2025",
            payment: "USD 12,000 (Fixed Price)",
            duration: "6 Months"
        },
        sections: [
            {
                heading: "1. Scope of Work",
                content: "The Contractor agrees to develop a custom recommendation engine using Python and TensorFlow. The project includes data preprocessing, model training, and API deployment on AWS."
            },
            {
                heading: "2. Intellectual Property (High Risk)",
                content: "The Company shall own all rights, title, and interest in and to the Work Product, including all pre-existing code, libraries, and tools used by the Contractor. The Contractor hereby assigns all moral rights and future inventions to the Company in perpetuity."
            },
            {
                heading: "3. Non-Compete (Void in India)",
                content: "The Contractor shall not, for a period of 5 years following the termination of this Agreement, engage in any business or provide services to any client in the field of Artificial Intelligence or Software Development globally."
            },
            {
                heading: "4. Payment Terms",
                content: "Payment of the Total Value shall be made net 120 days after the Company expresses full satisfaction with the final deliverable. No partial payments will be made."
            }
        ]
    },
    {
        filename: "02_Graphic_Design_Retainer.docx",
        title: "Graphic Design Retainer Agreement",
        company: {
            name: "Creative Pulse Studios LLP",
            address: "88 Design District, Hauz Khas, New Delhi, DL 110016",
            gstin: "07BBBBB1111B1Z2",
            email: "hello@creativepulse.io",
            phone: "+91 11 9876 5432"
        },
        contractor: {
            name: "Priya Verma (Visual Designer)",
            address: "12 Art Avenue, Mumbai, MH 400050"
        },
        meta: {
            date: "January 10, 2026",
            payment: "INR 50,000 per month",
            duration: "12 Months (Retainer)"
        },
        sections: [
            {
                heading: "1. Services",
                content: "Contractor will provide up to 20 hours of graphic design services per month, including logo design, social media assets, and branding materials."
            },
            {
                heading: "2. Exclusivity (Unfair)",
                content: "During the term of this Agreement, the Contractor shall not accept work from any other client, regardless of industry or conflict of interest."
            },
            {
                heading: "3. Revisions",
                content: "The Contractor agrees to provide unlimited revisions until the Client is 100% satisfied, at no additional cost."
            }
        ]
    },
    {
        filename: "03_Video_Editing_Service_Contract.docx",
        title: "Video Editing Service Contract",
        company: {
            name: "Cinematic Horizons Media",
            address: "Film City Road, Goregaon East, Mumbai, MH 400065",
            gstin: "27CCCCC2222C1Z3",
            email: "producer@cinematichorizons.com",
            phone: "+91 22 4567 8901"
        },
        contractor: {
            name: "Arjun Singh (Editor)",
            address: "78 Frame Street, Hyderabad, TS 500033"
        },
        meta: {
            date: "February 1, 2026",
            payment: "INR 1,50,000 Total",
            duration: "4 Weeks"
        },
        sections: [
            {
                heading: "1. Project Description",
                content: "Edit raw footage into a 10-minute 4K documentary style video with color grading and sound design."
            },
            {
                heading: "2. Payment Structure",
                content: "50% deposit upon signing, 50% upon completion."
            },
            {
                heading: "3. Forced Labour (High Risk)",
                content: "If the Client is not satisfied, the Contractor must continue working on the project indefinitely without additional compensation until approval is granted. Use of Article 23 defenses is waived."
            }
        ]
    },
    {
        filename: "04_Web_Development_Agreement.docx",
        title: "Full Stack Web Development Contract",
        company: {
            name: "TechNova Innovations Ltd",
            address: "Sector V, Salt Lake, Kolkata, WB 700091",
            gstin: "19DDDDD3333D1Z4",
            email: "contact@technova.com",
            phone: "+91 33 2222 3333"
        },
        contractor: {
            name: "Sofia Khan (Full Stack Dev)",
            address: "99 Code Block, Bangalore, KA 560001"
        },
        meta: {
            date: "March 5, 2026",
            payment: "USD 8,500",
            duration: "3 Months"
        },
        sections: [
            {
                heading: "1. Deliverables",
                content: "Build a responsive e-commerce website using Next.js and Shopify integration."
            },
            {
                heading: "2. Warranty",
                content: "Contractor warrants that the code will be bug-free for 10 years and agrees to fix any issue arising within that period for free."
            },
            {
                heading: "3. Jurisdiction",
                content: "Any disputes arising from this agreement shall be settled exclusively in the courts of Antarctica, and the Contractor waives any right to object to such venue."
            }
        ]
    },
    {
        filename: "05_Social_Media_Management.docx",
        title: "Social Media Management Contract",
        company: {
            name: "Viral Vibes Agency",
            address: "Cyber Hub, Gurgaon, HR 122002",
            gstin: "06EEEEE4444E1Z5",
            email: "growth@viralvibes.com",
            phone: "+91 124 5555 6666"
        },
        contractor: {
            name: "Vikram Malhotra",
            address: "21 Influencer Lane, Delhi, DL 110001"
        },
        meta: {
            date: "April 1, 2026",
            payment: "INR 25,000 per month",
            duration: "6 Months"
        },
        sections: [
            {
                heading: "1. Daily Duties",
                content: "Post 3 times daily on Instagram, LinkedIn, and Twitter."
            },
            {
                heading: "2. Security Deposit",
                content: "Contractor shall deposit $1,000 with the Client as security against potential damages. This deposit is non-refundable if the contract is terminated early."
            }
        ]
    }
];

function createDoc(contract: ContractData): Document {
    return new Document({
        sections: [{
            properties: {},
            children: [
                // Header Details Table
                new Table({
                    width: {
                        size: 100,
                        type: WidthType.PERCENTAGE,
                    },
                    borders: {
                        top: { style: BorderStyle.SINGLE, size: 1, color: "888888" },
                        bottom: { style: BorderStyle.SINGLE, size: 1, color: "888888" },
                        left: { style: BorderStyle.NONE, size: 0, color: "auto" },
                        right: { style: BorderStyle.NONE, size: 0, color: "auto" },
                        insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
                        insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
                    },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    children: [
                                        new Paragraph({ children: [new TextRun({ text: "CLIENT DETAILS:", bold: true })] }),
                                        new Paragraph({ text: contract.company.name }),
                                        new Paragraph({ text: contract.company.address }),
                                        new Paragraph({ text: `GSTIN: ${contract.company.gstin}` }),
                                        new Paragraph({ text: `Email: ${contract.company.email}` }),
                                        new Paragraph({ text: `Phone: ${contract.company.phone}` }),
                                    ],
                                }),
                                new TableCell({
                                    children: [
                                        new Paragraph({ children: [new TextRun({ text: "CONTRACTOR:", bold: true })] }),
                                        new Paragraph({ text: contract.contractor.name }),
                                        new Paragraph({ text: contract.contractor.address }),
                                        new Paragraph({ text: "" }),
                                        new Paragraph({ children: [new TextRun({ text: `Date: ${contract.meta.date}`, bold: true })] }),
                                        new Paragraph({ children: [new TextRun({ text: `Value: ${contract.meta.payment}`, bold: true })] }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                new Paragraph({ text: "" }), // Spacer
                new Paragraph({
                    text: contract.title,
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 400, after: 400 }
                }),
                ...contract.sections.flatMap(section => [
                    new Paragraph({
                        text: section.heading,
                        heading: HeadingLevel.HEADING_2,
                        spacing: { before: 200, after: 100 }
                    }),
                    new Paragraph({
                        children: [new TextRun(section.content)],
                        spacing: { after: 200 }
                    })
                ]),
                new Paragraph({
                    text: "\n\n_________________________\nSignature of Contractor",
                    alignment: AlignmentType.RIGHT,
                    spacing: { before: 800 }
                }),
                new Paragraph({
                    text: `_________________________\n${contract.company.name}`,
                    alignment: AlignmentType.LEFT,
                    spacing: { before: -400 } // Align somewhat with above
                })
            ]
        }]
    });
}

async function generate() {
    console.log(`Generating ${contracts.length} realistic contracts in ${OUTPUT_DIR}...`);

    for (const contract of contracts) {
        const doc = createDoc(contract);
        const buffer = await Packer.toBuffer(doc);
        const filePath = path.join(OUTPUT_DIR, contract.filename);
        fs.writeFileSync(filePath, buffer);
        console.log(`Created: ${contract.filename}`);
    }

    console.log("All contracts updated successfully!");
}

generate().catch(console.error);

export { };
