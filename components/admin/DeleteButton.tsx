"use client";

import { useTransition } from "react";
import { buttonDangerClass } from "./ui";

export function DeleteButton({
  action,
  confirmMessage = "Delete this item? This can't be undone.",
}: {
  action: () => Promise<void>;
  confirmMessage?: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      className={buttonDangerClass}
      onClick={() => {
        if (window.confirm(confirmMessage)) {
          startTransition(() => {
            action();
          });
        }
      }}
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
