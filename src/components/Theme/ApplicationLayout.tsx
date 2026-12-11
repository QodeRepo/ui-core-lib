import type { ReactNode } from "react";

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="qr-filter-bar">{children}</div>;
}

export function TranscriptRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="qr-transcript-row">
      <strong>{label}</strong>
      <div>{children}</div>
    </div>
  );
}
