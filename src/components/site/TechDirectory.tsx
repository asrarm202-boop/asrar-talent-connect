import { useMemo, useState } from "react";
import {
  Activity,
  AppWindow,
  Blocks,
  Bot,
  Boxes,
  BrainCircuit,
  Bug,
  Cable,
  ChevronDown,
  CircuitBoard,
  ClipboardList,
  Cloud,
  CodeXml,
  Coffee,
  Container,
  Database,
  HardDrive,
  HeartPulse,
  Landmark,
  Layers,
  LifeBuoy,
  MonitorSmartphone,
  Network,
  Palette,
  Puzzle,
  RadioTower,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  SquareKanban,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { techCategories, techDirectory, type TechGroup } from "@/content/technologies";
import { cn } from "@/lib/utils";

// One icon per category, in the same order as techCategories.
const categoryIcons: LucideIcon[] = [
  CodeXml,
  MonitorSmartphone,
  Server,
  Coffee,
  AppWindow,
  Cloud,
  Container,
  HardDrive,
  Network,
  SquareKanban,
  Palette,
  Database,
  BrainCircuit,
  ShieldCheck,
  Bug,
  Boxes,
  Users,
  Workflow,
  Smartphone,
  ClipboardList,
  HeartPulse,
  Bot,
  CircuitBoard,
  RadioTower,
  Cable,
  Layers,
  Activity,
  Blocks,
  Puzzle,
  Landmark,
  LifeBuoy,
];

const countItems = (groups: TechGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);
const totalItems = techCategories.reduce((n, c) => n + countItems(c.groups), 0);

export function TechDirectory({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const q = query.trim().toLowerCase();

  const results = useMemo(
    () =>
      techCategories
        .map((category, index) => {
          const Icon = categoryIcons[index % categoryIcons.length] ?? Layers;
          const total = countItems(category.groups);
          if (!q || category.title.toLowerCase().includes(q)) {
            return { category, Icon, total, groups: category.groups, matches: total };
          }
          const groups = category.groups
            .map((g) => ({ ...g, items: g.items.filter((item) => item.toLowerCase().includes(q)) }))
            .filter((g) => g.items.length > 0);
          return { category, Icon, total, groups, matches: countItems(groups) };
        })
        .filter((r) => r.matches > 0),
    [q],
  );

  const allOpen = open.size === techCategories.length;
  const matchCount = results.reduce((n, r) => n + r.matches, 0);

  const toggle = (title: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  return (
    <div>
      <div className="glass rounded-2xl p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={techDirectory.searchPlaceholder}
            aria-label={techDirectory.searchLabel}
            className="h-13 w-full rounded-xl border border-input bg-surface-deep/70 pl-12 pr-12 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label={techDirectory.clearLabel}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <p className="min-w-0 text-sm text-muted-foreground" aria-live="polite">
            {q ? (
              <>
                <span className="font-semibold text-foreground">{matchCount}</span>{" "}
                {techDirectory.matchesLabel}
              </>
            ) : (
              <>
                <span className="font-semibold text-foreground">{techCategories.length}</span>{" "}
                {techDirectory.domainsLabel} ·{" "}
                <span className="font-semibold text-foreground">{totalItems}</span>{" "}
                {techDirectory.itemsLabel}
              </>
            )}
          </p>
          {!q && (
            <button
              type="button"
              onClick={() =>
                setOpen(allOpen ? new Set() : new Set(techCategories.map((c) => c.title)))
              }
              className="shrink-0 rounded-lg border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              {allOpen ? techDirectory.collapseAll : techDirectory.expandAll}
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border px-6 py-10 text-center text-muted-foreground">
          {techDirectory.noResults}
        </p>
      ) : (
        <ul className="mt-6 grid items-start gap-4 lg:grid-cols-2">
          {results.map(({ category, Icon, total, groups, matches }, i) => {
            const expanded = Boolean(q) || open.has(category.title);
            const panelId = `tech-panel-${i}`;
            const preview = category.groups.flatMap((g) => g.items).slice(0, 4);
            return (
              <li
                key={category.title}
                className={cn(
                  "rounded-2xl border bg-card transition-colors duration-300",
                  expanded ? "border-primary/40" : "border-border hover:border-primary/40",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(category.title)}
                  disabled={Boolean(q)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-4 text-left focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/40 disabled:cursor-default disabled:opacity-100 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-semibold leading-snug text-foreground sm:text-lg">
                      {category.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {q ? `${matches} ${techDirectory.matchesLabel}` : `${total} ${techDirectory.itemsLabel}`}
                    </span>
                  </span>
                  {!q && (
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                        expanded && "rotate-180 text-primary",
                      )}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {expanded ? (
                  <div id={panelId} className="space-y-4 px-4 pb-5 sm:px-5">
                    {groups.map((group) => (
                      <div key={group.label ?? "all"}>
                        {group.label && (
                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            {group.label}
                          </p>
                        )}
                        <ul className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-border bg-surface-deep/70 px-3 py-1.5 text-sm font-medium text-foreground"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p id={panelId} className="truncate px-4 pb-4 text-sm text-muted-foreground sm:px-5">
                    {preview.join(" · ")}
                    {total > preview.length &&
                      ` · +${total - preview.length} ${techDirectory.moreLabel}`}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
