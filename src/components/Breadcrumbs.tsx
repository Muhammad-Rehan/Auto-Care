import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: { name: string; path: string }[];
  tone?: "dark" | "light";
}) {
  const base = tone === "dark" ? "text-white/45" : "text-muted";
  const active = tone === "dark" ? "text-white/85" : "text-ink";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.path}-${item.name}`} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className={`font-medium ${active}`}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={item.path}
                    className={`transition-colors hover:text-accent ${base}`}
                  >
                    {item.name}
                  </Link>
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${base}`}
                    aria-hidden="true"
                  />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
