import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

const RECEIPTS_FOLDER = "saosini-comprobantes";

/**
 * Uploads a payment receipt as an "authenticated" asset: it cannot be opened
 * by URL guessing, only through a signed URL generated server-side for admins.
 */
export async function uploadReceipt(file: File): Promise<string> {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await new Promise<{ public_id: string }>((resolve, reject) => {
        cloudinary.uploader
            .upload_stream({ folder: RECEIPTS_FOLDER, type: "authenticated", resource_type: "image" }, (err, res) =>
                err || !res ? reject(err ?? new Error("upload failed")) : resolve(res)
            )
            .end(buffer);
    });
    return result.public_id;
}

/** Short-lived signed URL to view a receipt in the admin. */
export function receiptUrl(publicId: string): string {
    return cloudinary.url(publicId, {
        type: "authenticated",
        sign_url: true,
        secure: true,
        resource_type: "image",
        expires_at: Math.floor(Date.now() / 1000) + 60 * 30,
    });
}
