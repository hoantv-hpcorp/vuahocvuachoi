import { PendingLink } from "@/components/PendingLink";

export function ChildChip() {
  return (
    <PendingLink href="/profiles" className="chip on">
      <span className="avatar-mini">N</span>
      Bé Na · Lớp 2
    </PendingLink>
  );
}
