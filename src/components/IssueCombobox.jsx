import React, { useMemo, useState } from "react";
import { Calendar, Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

function formatShortDate(date) {
  const [, month, day] = String(date || "").split("-");
  return month && day ? `${month}.${day}` : date;
}

function formatMonthHeading(monthKey) {
  const [year, month] = String(monthKey || "").split("-");
  return year && month ? `${year} / ${month}` : monthKey;
}

export function IssueCombobox({ issues, activeDate, onSelect }) {
  const [open, setOpen] = useState(false);

  const activeIssue = useMemo(
    () => issues.find((item) => item.date === activeDate) || issues[0],
    [issues, activeDate],
  );

  const groupedIssues = useMemo(() => {
    const groups = new Map();
    for (const issue of issues) {
      const monthKey = issue.date.slice(0, 7);
      if (!groups.has(monthKey)) groups.set(monthKey, []);
      groups.get(monthKey).push(issue);
    }
    return [...groups.entries()];
  }, [issues]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label="选择简报日期"
          className={cn(
            "group flex h-[38px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[10px] border border-border bg-background/92 px-3 text-left text-[12px] text-foreground shadow-[0_1px_2px_rgba(17,17,17,0.03)] transition-[border-color,background-color,box-shadow] duration-150 outline-none hover:border-foreground/30 hover:bg-background focus-visible:border-foreground/45 focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Calendar size={14} strokeWidth={1.8} className="shrink-0 text-muted-foreground" />
            {activeIssue ? (
              <>
                <span className="shrink-0 rounded-[6px] bg-accent px-1.5 py-0.5 font-['Inter',sans-serif] text-[10px] font-bold text-accent-foreground">
                  {formatShortDate(activeIssue.date)} {activeIssue.weekday}
                </span>
                <span className="truncate text-[12px] font-medium text-foreground">
                  {activeIssue.headline}
                </span>
              </>
            ) : (
              <span className="text-[12px] text-muted-foreground">选择简报期号</span>
            )}
          </span>
          <ChevronsUpDown
            size={14}
            strokeWidth={1.9}
            className="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent align="center" sideOffset={8} className="w-[min(520px,calc(100vw-24px))] p-0">
        <Command>
          <CommandInput placeholder="搜索日期（如 12.23 / 2026-12）或头条关键词…" />
          <CommandList>
            <CommandEmpty>没有找到匹配的往期简报</CommandEmpty>
            {groupedIssues.map(([monthKey, monthIssues]) => (
              <CommandGroup key={monthKey} heading={formatMonthHeading(monthKey)}>
                {monthIssues.map((issue) => {
                  const selected = issue.date === activeDate;
                  return (
                    <CommandItem
                      key={issue.date}
                      value={`${issue.date} ${formatShortDate(issue.date)} ${issue.weekday} ${issue.headline}`}
                      onSelect={() => {
                        onSelect(issue.date);
                        setOpen(false);
                      }}
                      className={cn(selected && "bg-accent/80 font-semibold text-accent-foreground")}
                    >
                      <span className="w-[76px] shrink-0 font-['Inter',sans-serif] text-[10px] font-bold text-muted-foreground">
                        {formatShortDate(issue.date)} {issue.weekday}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[12px] text-foreground">
                        {issue.headline}
                      </span>
                      <Check
                        size={14}
                        strokeWidth={2.4}
                        style={{ color: "var(--ui-accent-strong)" }}
                        className={cn("shrink-0 transition-opacity", selected ? "opacity-100" : "opacity-0")}
                      />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
          </CommandList>
          <div className="flex items-center justify-between border-t border-border px-3 py-2 text-[10px] text-muted-foreground">
            <span>共 {issues.length} 期归档</span>
            <span>↑↓ 选择 · Enter 确认 · Esc 关闭</span>
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
