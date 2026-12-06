"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function RetrySavedList() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button className="vh-secondary" type="button" disabled={pending}
      onClick={() => startTransition(() => router.refresh())}>
      {pending ? "Trying again..." : "Try again"}
    </button>
  );
}
