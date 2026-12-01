"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { markLeadContacted } from "@/lib/actions/leads";

export default function ContactedToggle({ id, contacted }: { id: string; contacted: boolean }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    return (
        <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
                type="checkbox"
                checked={contacted}
                disabled={pending}
                onChange={(e) => start(async () => { await markLeadContacted(id, e.target.checked); router.refresh(); })}
            />
            Contactado
        </label>
    );
}
