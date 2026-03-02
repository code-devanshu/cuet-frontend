"use client";

import { ChevronDown } from "lucide-react";

export default function FaqSection() {
    const faqList = [
        {
            step: "01",
            title: "How do I download my CUET response sheet?",
            plainText:
                "Visit cuet.nta.nic.in, click on 'Display of Recorded Responses and Answer Key', login using Application No. & Password or DOB, and download your response sheet (PDF or HTML).",
            answer: (
                <ol className="list-decimal list-inside space-y-1.5 pl-2">
                    <li>
                        Visit{" "}
                        <a
                            href="https://cuet.nta.nic.in"
                            target="_blank"
                            className="text-primary font-medium hover:underline"
                            rel="noopener noreferrer"
                        >
                            cuet.nta.nic.in
                        </a>
                    </li>
                    <li>
                        Click on &ldquo;Display of Recorded Responses and
                        Answer Key&rdquo;
                    </li>
                    <li>Login using Application No. &amp; Password or DOB</li>
                    <li>Download your response sheet (PDF or HTML)</li>
                </ol>
            ),
        },
        {
            step: "02",
            title: "How do I save subject-wise answer key HTML files?",
            plainText:
                "Open subject-wise link from CUET portal, then save it using: Desktop - Right-click → Save As → Webpage; Android - Tap 3-dots → Share or Save Page; iPhone - Share icon → Save to Files.",
            answer: (
                <div className="space-y-3">
                    <p>Repeat for each subject you appeared in:</p>
                    <ul className="space-y-2 pl-2">
                        <li>Open subject-wise link from the CUET portal</li>
                        <li>
                            Save the page using:
                            <ul className="mt-1.5 space-y-1 pl-4">
                                <li>
                                    <span className="font-semibold text-foreground">
                                        Desktop:
                                    </span>{" "}
                                    Right-click → &ldquo;Save As…&rdquo; →
                                    Webpage
                                </li>
                                <li>
                                    <span className="font-semibold text-foreground">
                                        Android:
                                    </span>{" "}
                                    Tap 3-dots → Share or Save Page
                                </li>
                                <li>
                                    <span className="font-semibold text-foreground">
                                        iPhone:
                                    </span>{" "}
                                    Share icon → Save to Files
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            ),
        },
    ];

    return (
        <section id="faq" className="max-w-3xl mx-auto px-4 scroll-mt-20 print:hidden">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                    How to Download Your Files
                </h2>
                <p className="text-sm text-muted-foreground">
                    Follow these steps to get your CUET response sheet and
                    answer keys from the official portal
                </p>
            </div>

            <div className="space-y-3">
                {faqList.map((faq, i) => (
                    <details
                        key={i}
                        className="group border border-border rounded-xl bg-white overflow-hidden"
                        open={i === 0}
                    >
                        <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-muted/30 transition-colors">
                            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 tabular-nums">
                                {faq.step}
                            </div>
                            <span className="font-semibold text-sm text-foreground flex-1">
                                {faq.title}
                            </span>
                            <ChevronDown
                                size={16}
                                className="text-muted-foreground transition-transform duration-200 group-open:rotate-180 flex-shrink-0"
                            />
                        </summary>
                        <div className="px-5 pb-5 pt-3 border-t border-border/40 text-sm text-muted-foreground">
                            {faq.answer}
                        </div>
                    </details>
                ))}
            </div>

            <script type="application/ld+json" suppressHydrationWarning>
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: faqList.map((faq) => ({
                        "@type": "Question",
                        name: faq.title,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: faq.plainText,
                        },
                    })),
                })}
            </script>
        </section>
    );
}
