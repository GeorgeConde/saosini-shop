"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { setLessonCompleted } from "@/lib/actions/course-progress";

export default function CompleteLessonButton({ lessonId, completed }: { lessonId: string; completed: boolean }) {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [optimistic, setOptimistic] = useOptimistic(completed);

    return (
        <button
            type="button"
            disabled={pending}
            onClick={() =>
                start(async () => {
                    setOptimistic(!optimistic);
                    await setLessonCompleted(lessonId, !optimistic);
                    router.refresh();
                })
            }
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shrink-0 transition-colors ${
                optimistic ? "bg-green-600 hover:bg-green-700" : "bg-white/10 hover:bg-white/20"
            }`}
        >
            {optimistic ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
            {optimistic ? "Completada" : "Marcar como completada"}
        </button>
    );
}
