import { useRef, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export default function UploadReceipt({
    expenseId,
    existingReceiptId,
}: {
    expenseId: Id<"expenses">;
    existingReceiptId?: string;
}) {
    const generateUploadUrl = useMutation(api.files.generateUploadUrl);
    const saveReceipt = useMutation(api.files.saveReceiptToExpense);
    const fileInput = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            // 1. Get upload URL
            const postUrl = await generateUploadUrl();

            // 2. Upload file
            const result = await fetch(postUrl, {
                method: "POST",
                headers: { "Content-Type": file.type },
                body: file,
            });
            const { storageId } = await result.json();

            // 3. Save to expense
            await saveReceipt({ expenseId, storageId });
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed");
        } finally {
            setIsUploading(false);
            // Clear input
            if (fileInput.current) fileInput.current.value = "";
        }
    };

    return (
        <div className="flex items-center gap-2">
            {existingReceiptId ? (
                <a
                    href={new URL(`${import.meta.env.VITE_CONVEX_URL}`).origin.replace(".convex.cloud", ".convex.site") + `/getImage?storageId=${existingReceiptId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline"
                >
                    View Receipt
                </a>
            ) : (
                <span className="text-sm text-gray-500">No receipt</span>
            )}

            <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-xs border border-gray-300">
                {isUploading ? "Uploading..." : "Upload"}
                <input
                    type="file"
                    ref={fileInput}
                    className="hidden"
                    accept="image/*,application/pdf"
                    onChange={handleUpload}
                    disabled={isUploading}
                />
            </label>
        </div>
    );
}
