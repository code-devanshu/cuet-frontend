"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { cn } from "@/lib/utils";
import { X, UploadCloud, FileText, Code2 } from "lucide-react";

interface DropzoneProps {
    label: string;
    accept: { [mimeType: string]: string[] };
    onFilesSelected: (files: FileList) => void;
}

function FileChip({
    file,
    onRemove,
}: {
    file: File;
    onRemove: () => void;
}) {
    const isPdf = file.type === "application/pdf";
    const sizeKB = file.size / 1024;
    const sizeStr =
        sizeKB > 1024
            ? `${(sizeKB / 1024).toFixed(1)} MB`
            : `${sizeKB.toFixed(0)} KB`;
    const Icon = isPdf ? FileText : Code2;

    return (
        <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-lg px-3 py-1.5 max-w-[260px]">
            <Icon size={13} className="text-primary flex-shrink-0" />
            <span className="truncate text-xs font-medium text-foreground flex-1">
                {file.name}
            </span>
            <span className="text-xs text-muted-foreground flex-shrink-0">
                {sizeStr}
            </span>
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onRemove();
                }}
                className="flex-shrink-0 text-muted-foreground hover:text-destructive transition-colors"
            >
                <X size={11} />
            </button>
        </div>
    );
}

export default function Dropzone({
    label,
    accept,
    onFilesSelected,
}: DropzoneProps) {
    const [files, setFiles] = useState<File[]>([]);

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const updatedFiles = [...files, ...acceptedFiles];
            const dt = new DataTransfer();
            updatedFiles.forEach((file) => dt.items.add(file));
            setFiles(updatedFiles);
            onFilesSelected(dt.files);
        },
        [files, onFilesSelected]
    );

    const removeFile = (indexToRemove: number) => {
        const updatedFiles = files.filter((_, i) => i !== indexToRemove);
        setFiles(updatedFiles);
        const dt = new DataTransfer();
        updatedFiles.forEach((file) => dt.items.add(file));
        onFilesSelected(dt.files);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        multiple: true,
    });

    const extensions = Object.values(accept).flat().join(", ");

    return (
        <div className="space-y-2">
            {label && (
                <p className="text-sm font-medium text-foreground">{label}</p>
            )}

            <div
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed rounded-xl px-6 py-7 text-center cursor-pointer transition-all duration-200",
                    isDragActive
                        ? "border-primary bg-primary/5 scale-[1.005]"
                        : "border-border bg-muted/20 hover:border-primary/50 hover:bg-primary/[0.02]"
                )}
            >
                <input {...getInputProps()} />
                <UploadCloud
                    size={26}
                    className={cn(
                        "mx-auto mb-2.5 transition-colors",
                        isDragActive
                            ? "text-primary"
                            : "text-muted-foreground"
                    )}
                />
                <p className="text-sm font-medium text-foreground">
                    {isDragActive
                        ? "Drop files here"
                        : "Drag & drop or click to browse"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                    {extensions} files supported
                </p>
            </div>

            {files.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                    {files.map((file, i) => (
                        <FileChip
                            key={i}
                            file={file}
                            onRemove={() => removeFile(i)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
