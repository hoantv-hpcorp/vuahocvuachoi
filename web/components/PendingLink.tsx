"use client";

import Link, { useLinkStatus } from "next/link";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";

export function NavigationFeedback({ pending, label = "Đang mở trang…" }: { pending: boolean; label?: string }) {
  return (
    <span className="navigation-feedback" role="status" data-pending={pending || undefined}>
      <span className="navigation-feedback-text">{pending ? label : ""}</span>
    </span>
  );
}

function LinkFeedback() {
  const { pending } = useLinkStatus();
  return <NavigationFeedback pending={pending} />;
}

export function PendingLink({ children, className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={className ? `navigation-control ${className}` : "navigation-control"}>
      {children}
      <LinkFeedback />
    </Link>
  );
}

export function LogoutLink({ children, className }: { children: ReactNode; className: string }) {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const reset = () => setPending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  return (
    <a
      href="/auth/logout"
      className={`navigation-control ${className}`}
      onClick={event => {
        if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
          setPending(true);
        }
      }}
    >
      {children}
      <NavigationFeedback pending={pending} label="Đang đăng xuất…" />
    </a>
  );
}
