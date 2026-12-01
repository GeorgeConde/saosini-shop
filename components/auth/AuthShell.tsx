import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/site";

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
    return (
        <div className="min-h-[80vh] flex flex-col justify-center px-4 py-12 bg-neutral-50">
            <div className="mx-auto w-full max-w-md">
                <div className="bg-white p-8 rounded-3xl shadow-xl ring-1 ring-black/5">
                    <Link href="/" className="flex justify-center mb-6" aria-label={BRAND.name}>
                        <Image src={BRAND.icon} alt="" width={56} height={56} />
                    </Link>
                    <h1 className="text-center text-2xl font-display font-bold text-neutral-900">{title}</h1>
                    <p className="mt-2 mb-8 text-center text-sm text-neutral-600">{subtitle}</p>
                    {children}
                </div>
            </div>
        </div>
    );
}
