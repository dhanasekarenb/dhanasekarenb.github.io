import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const description =
    "AI/ML engineer in Chennai. Computer vision and LLM features in production at Forsche Technology Solutions, and models built from scratch, from NumPy backprop to a small GPT.";

export const metadata: Metadata = {
    title: "Dhanasekaren Balasubramanian · AI/ML Engineer",
    description,
    keywords: [
        "Dhanasekaren Balasubramanian",
        "AI/ML Engineer",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "YOLO",
        "LLM",
        "RAG",
        "PyTorch",
        "Chennai",
    ],
    openGraph: {
        title: "Dhanasekaren Balasubramanian · AI/ML Engineer",
        description,
        type: "website",
        url: "https://dhanasekarenb.github.io/",
    },
    verification: {
        google: "aiM9CzXJwU7XCUWekzsO_9QK6dWAFUfN6Y6VDwGhh2M",
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
            <body>{children}</body>
        </html>
    );
}
