import { FileText, Zap, ShieldCheck } from "lucide-react";
import FaqSection from "@/components/FaqSection";
import UploadForm from "@/components/UploadForm";

export const metadata = {
    // With metadataBase in layout.tsx, relative image paths work correctly.
    // The OG image is dynamically generated from /src/app/opengraph-image.tsx.
    title: "CUET Score Calculator 2025 – Free Instant OMR Scoring",
    description:
        "Upload your CUET UG 2025 OMR response PDF and subject-wise answer key HTML to instantly calculate your score. Free, accurate, no registration needed.",
    keywords: [
        "CUET score calculator",
        "CUET 2025 score calculator",
        "CUET marks calculator",
        "calculate CUET score",
        "CUET UG 2025",
        "CUET OMR response",
        "CUET answer key calculator",
        "CUET score calculator online free",
    ],
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "CUET Score Calculator 2025 – Free & Instant",
        description:
            "Instantly calculate your CUET UG 2025 score by uploading your OMR response PDF and answer key HTML. Fast, accurate, 100% free.",
        url: "https://cuet-frontend.vercel.app/",
        siteName: "CUET Score Calculator",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: "CUET Score Calculator 2025 – Calculate your CUET UG score instantly",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "CUET Score Calculator 2025 – Free & Instant",
        description:
            "Get your CUET UG 2025 score instantly by uploading your OMR PDF and answer key HTML files.",
        images: ["/opengraph-image"],
    },
    verification: {
        google: "nRNC9qtM0cQ39ZyShV4d-jRhFoES1Ut9SniBisJcDso",
    },
};

// ── Rich structured data ─────────────────────────────────────────────────────
// WebApplication schema: tells Google this is a free online tool.
// HowTo schema: eligible for rich results in search (steps shown directly in SERP).
const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "CUET Score Calculator 2025",
    url: "https://cuet-frontend.vercel.app/",
    description:
        "Free online tool to instantly calculate your CUET UG 2025 score by uploading your OMR response PDF and subject-wise answer key HTML files.",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    featureList: [
        "Instant CUET score calculation",
        "Subject-wise score breakdown",
        "OMR PDF upload",
        "Answer key HTML processing",
        "No registration required",
    ],
    creator: {
        "@type": "Organization",
        name: "CUET Score Calculator",
        url: "https://cuet-frontend.vercel.app/",
    },
};

const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Calculate Your CUET UG 2025 Score Online",
    description:
        "Step-by-step guide to calculate your CUET 2025 score for free using the online CUET Score Calculator.",
    totalTime: "PT5M",
    step: [
        {
            "@type": "HowToStep",
            position: 1,
            name: "Download Your CUET OMR Response Sheet",
            text: "Visit cuet.nta.nic.in, click 'Display of Recorded Responses and Answer Key', login with your Application No., and download your OMR response sheet as a PDF.",
        },
        {
            "@type": "HowToStep",
            position: 2,
            name: "Save Subject-wise Answer Key HTML Files",
            text: "Open the subject-wise answer key link from the CUET portal and save each page as an HTML file — one file per subject you appeared in.",
        },
        {
            "@type": "HowToStep",
            position: 3,
            name: "Upload Files and Calculate Score",
            text: "Upload your OMR response PDF and answer key HTML files to CUET Score Calculator and click 'Upload & Calculate Score' to get your instant, subject-wise score breakdown.",
        },
    ],
};

const features = [
    { icon: Zap, label: "Results in seconds" },
    { icon: ShieldCheck, label: "100% private — no data stored" },
    { icon: FileText, label: "Subject-wise breakdown" },
];

export default function Home() {
    return (
        <>
            {/* Structured data for Google rich results */}
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(webApplicationSchema),
                }}
            />
            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(howToSchema),
                }}
            />

            <div
                className="min-h-screen"
                style={{
                    background:
                        "linear-gradient(150deg, #f8fafc 0%, #eff6ff 55%, #eef2ff 100%)",
                }}
            >
                <main className="max-w-5xl mx-auto px-4 pt-10 pb-24">
                    {/* Hero */}
                    <div className="text-center max-w-2xl mx-auto mb-14 space-y-5 print:hidden">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-4 py-1.5 rounded-full border border-primary/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            CUET UG 2025 · Results Season
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight text-foreground">
                            Calculate Your{" "}
                            <span className="text-primary">CUET Score</span>{" "}
                            Instantly
                        </h1>

                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                            Upload your OMR response PDF and subject-wise answer
                            key HTML files. Get a detailed score breakdown in
                            seconds — no sign-up required.
                        </p>

                        <div className="flex flex-wrap justify-center gap-2 pt-1">
                            {features.map(({ icon: Icon, label }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-1.5 text-sm text-muted-foreground bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/60 shadow-sm"
                                >
                                    <Icon size={13} className="text-primary" />
                                    {label}
                                </div>
                            ))}
                        </div>
                    </div>

                    <UploadForm />

                    <div className="mt-20 print:hidden">
                        <FaqSection />
                    </div>
                </main>
            </div>
        </>
    );
}
