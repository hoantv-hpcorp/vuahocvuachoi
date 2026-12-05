"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function PendingSubmit({ children, className, label, labelClassName, pendingLabel }: {
  children?: ReactNode;
  className: string;
  label: string;
  labelClassName?: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className={className} disabled={pending}>
      {children}
      <span className={labelClassName} aria-live="polite">{pending ? pendingLabel : label}</span>
    </button>
  );
}
