"use client";

import { useRef, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import SummaryCards from "./SummaryCard";
import Dropzone from "@/components/Dropzone";
import { SummaryItem, StudentInfo } from "@/types/interface";
import { Upload, Loader2, ChevronRight, User, Hash, RotateCcw } from "lucide-react";

const mockApiResponse = {
    student: {
        Name: "Rober William",
        "Application No": "99999999999999",
    },
    summary: [
        {
            Category: "Physics",
            Total: 50,
            Attempted: 44,
            Correct: 39,
            Incorrect: 5,
            "Not Answered": 6,
            Score: 190,
        },
        {
            Category: "Chemistry",
            Total: 50,
            Attempted: 50,
            Correct: 43,
            Incorrect: 7,
            "Not Answered": 0,
            Score: 208,
        },
    ],
};

function StepHeader({ number, title }: { number: number; title: string }) {
    return (
        <div className="flex items-center gap-3 mb-3">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0">
                {number}
            </div>
            <span className="text-sm font-semibold text-foreground">
                {title}
            </span>
        </div>
    );
}

export default function UploadForm() {
    const [pdfFiles, setPdfFiles] = useState<FileList | null>(null);
    const [htmlFiles, setHtmlFiles] = useState<FileList | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState<number | null>(null);
    const [summary, setSummary] = useState<SummaryItem[]>([]);
    const [student, setStudent] = useState<StudentInfo | null>(null);
    const [dropzoneKey, setDropzoneKey] = useState(0);

    const resultsRef = useRef<HTMLDivElement>(null);

    const handleUpload = async () => {
        if (!pdfFiles || !htmlFiles) {
            toast.error("Please upload both PDF and HTML files");
            return;
        }

        const formData = new FormData();
        Array.from(pdfFiles).forEach((file) =>
            formData.append("response_pdfs", file)
        );
        Array.from(htmlFiles).forEach((file) =>
            formData.append("html_files", file)
        );

        const toastId = toast.loading("Uploading and processing...");
        setProgress(10);
        setIsUploading(true);

        try {
            setTimeout(() => setProgress(40), 400);
            setTimeout(() => setProgress(70), 800);

            const backendUrl =
                process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

            const res = await axios.post(`${backendUrl}/upload`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setProgress(100);
            setSummary(res.data.data.summary || []);
            setStudent(res.data.data.student || null);

            toast.success("Scoring complete!", { id: toastId });

            // Scroll to results after DOM updates
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 150);
        } catch (err) {
            console.error(err);
            toast.error(
                "Something went wrong. Check backend or file formats.",
                { id: toastId }
            );
        } finally {
            setIsUploading(false);
            setTimeout(() => setProgress(null), 1500);
        }
    };

    const handleReset = () => {
        setSummary([]);
        setStudent(null);
        setPdfFiles(null);
        setHtmlFiles(null);
        setProgress(null);
        setDropzoneKey((k) => k + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="space-y-6">
            <Card className="shadow-xl shadow-primary/5 border border-border/60 bg-white/90 backdrop-blur-sm print:hidden">
                <CardContent className="p-6 md:p-8">
                    <div className="space-y-6">
                        <div>
                            <StepHeader
                                number={1}
                                title="Upload OMR Response PDFs"
                            />
                            <Dropzone
                                key={`pdf-${dropzoneKey}`}
                                label=""
                                accept={{ "application/pdf": [".pdf"] }}
                                onFilesSelected={(files) => setPdfFiles(files)}
                            />
                        </div>

                        <div className="border-t border-dashed border-border" />

                        <div>
                            <StepHeader
                                number={2}
                                title="Upload Answer Key HTML Files"
                            />
                            <Dropzone
                                key={`html-${dropzoneKey}`}
                                label=""
                                accept={{ "text/html": [".html"] }}
                                onFilesSelected={(files) =>
                                    setHtmlFiles(files)
                                }
                            />
                        </div>
                    </div>

                    <div className="mt-4 print:hidden">
                        <a
                            href="#faq"
                            className="inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline"
                        >
                            How do I download these files?
                            <ChevronRight size={12} />
                        </a>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <Button
                            onClick={handleUpload}
                            disabled={isUploading}
                            className="sm:w-auto flex items-center gap-2"
                        >
                            {isUploading ? (
                                <>
                                    <Loader2
                                        size={14}
                                        className="animate-spin"
                                    />
                                    Processing…
                                </>
                            ) : (
                                <>
                                    <Upload size={14} />
                                    Upload & Calculate Score
                                </>
                            )}
                        </Button>

                        {process.env.NODE_ENV === "development" && (
                            <Button
                                type="button"
                                variant="outline"
                                className="sm:w-auto"
                                onClick={() => {
                                    setStudent(mockApiResponse.student);
                                    setSummary(mockApiResponse.summary);
                                    setTimeout(() => {
                                        resultsRef.current?.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start",
                                        });
                                    }, 150);
                                }}
                            >
                                Load Sample Data
                            </Button>
                        )}
                    </div>

                    {progress !== null && (
                        <div className="mt-5 space-y-1.5">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Processing files…</span>
                                <span>{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-1.5" />
                        </div>
                    )}
                </CardContent>
            </Card>

            {summary.length > 0 && (
                <div ref={resultsRef} className="space-y-4 scroll-mt-20 print:mt-0">
                    {/* Print-only header — invisible on screen */}
                    <div className="hidden print:block pb-5 mb-2 border-b border-gray-200">
                        <h1 className="text-xl font-bold text-gray-900">
                            CUET Score Report 2025
                        </h1>
                        <p className="text-sm text-gray-500 mt-0.5">
                            Generated by CUET Score Calculator
                        </p>
                    </div>
                    {student && (
                        <Card className="border border-border/60 bg-white/90 shadow-sm">
                            <CardContent className="p-5">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                                    Student Details
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <User
                                                size={13}
                                                className="text-primary"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Name
                                            </p>
                                            <p className="font-semibold text-foreground">
                                                {student.Name}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Hash
                                                size={13}
                                                className="text-primary"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Application No
                                            </p>
                                            <p className="font-semibold text-foreground font-mono tracking-wide">
                                                {student["Application No"]}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <SummaryCards summary={summary} />

                    <div className="flex justify-center pt-4 print:hidden">
                        <Button
                            variant="outline"
                            onClick={handleReset}
                            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                        >
                            <RotateCcw size={14} />
                            Calculate Again
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
