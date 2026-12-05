"use client";

import { useTransition } from "react";
import { Device } from "@/components/Device";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [pending, startRetry] = useTransition();

  return (
    <Device>
      <div className="body">
        <h1>Chưa tải được trang</h1>
        <p>Đã có lỗi xảy ra. Vui lòng thử lại.</p>
        <button type="button" className="btn btn-primary" disabled={pending} onClick={() => startRetry(reset)}>
          <span aria-live="polite">{pending ? "Đang thử lại…" : "Thử lại"}</span>
        </button>
      </div>
    </Device>
  );
}
