import { ChevronDown } from "lucide-react";
import { T } from "@/components/preferences";
import { faqs, type Localized } from "@/lib/content";

export function FAQ({
  compact = false,
  items = faqs,
}: {
  compact?: boolean;
  items?: readonly { q: Localized; a: Localized }[];
}) {
  return (
    <div className={`faq-list ${compact ? "compact" : ""}`}>
      {items.slice(0, compact ? 3 : items.length).map((item) => (
        <details key={item.q.ar}>
          <summary><T value={item.q} /><ChevronDown size={18} /></summary>
          <p><T value={item.a} /></p>
        </details>
      ))}
    </div>
  );
}
