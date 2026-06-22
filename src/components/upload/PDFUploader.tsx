"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card } from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";
import { LuUpload, LuFileText, LuX } from "react-icons/lu";

interface PDFUploaderProps {
  onUpload: (file: File) => Promise<{ text: string; filename: string }>;
  onTextExtracted: (text: string, filename: string) => void;
}

export default function PDFUploader({ onUpload, onTextExtracted }: PDFUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      if (file.type !== "application/pdf") {
        setError("Only PDF files are accepted");
        return;
      }
      setUploading(true);
      setError(null);
      try {
        const result = await onUpload(file);
        setUploadedFile(result.filename);
        onTextExtracted(result.text, result.filename);
      } catch {
        setError("Failed to upload PDF. Please try again.");
      } finally {
        setUploading(false);
      }
    },
    [onUpload, onTextExtracted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          isDragActive
            ? "border-indigo-500 bg-indigo-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Spinner />
            <p className="text-sm text-gray-500">Processing PDF...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <LuUpload className="h-8 w-8 text-gray-400" />
            <p className="text-sm font-medium text-gray-700">
              {isDragActive ? "Drop your PDF here" : "Drag & drop a PDF, or click to browse"}
            </p>
            <p className="text-xs text-gray-400">Max file size: 10MB</p>
          </div>
        )}
      </div>

      {uploadedFile && (
        <Card className="flex items-center gap-3 p-3">
          <LuFileText className="h-5 w-5 text-indigo-600" />
          <span className="flex-1 text-sm text-gray-700">{uploadedFile}</span>
          <button
            onClick={() => setUploadedFile(null)}
            className="text-gray-400 hover:text-gray-600"
          >
            <LuX className="h-4 w-4" />
          </button>
        </Card>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
