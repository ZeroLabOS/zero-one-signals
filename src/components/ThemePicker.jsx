import React, { useState } from "react";
import { Check, Palette } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function ThemePicker({
  theme,
  themes,
  onChange,
  triggerClassName,
  description,
  align = "end",
}) {
  const [open, setOpen] = useState(false);
  const activeTheme = themes.find((item) => item.id === theme) || themes[0];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(triggerClassName)}
          aria-label="选择页面色板"
          title="选择页面色板"
        >
          <Palette size={17} strokeWidth={1.8} />
        </button>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-[276px] p-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-['Inter',sans-serif] text-[10px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
            VISUAL PALETTE
          </span>
          <b className="font-['Inter',sans-serif] text-[13px] font-bold text-foreground">
            {activeTheme?.name}
          </b>
        </div>
        {description && (
          <p className="mt-2.5 mb-0 text-[11px] leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        <div
          className="mt-4 grid grid-cols-7 gap-2"
          role="radiogroup"
          aria-label="选择主题色板"
        >
          {themes.map((item) => {
            const selected = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`${item.name}${item.label ? ` · ${item.label}` : ""} · ${item.color}`}
                title={`${item.name}${item.label ? ` · ${item.label}` : ""} (${item.color})`}
                style={{ backgroundColor: item.color }}
                className={cn(
                  "grid aspect-square w-full cursor-pointer place-items-center rounded-full border p-0 text-[#111] transition-[transform,box-shadow,border-color] duration-150 outline-none hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "border-foreground shadow-[0_0_0_3px_rgba(17,17,17,0.12)]"
                    : "border-foreground/30",
                )}
                onClick={() => {
                  onChange(item.id);
                  setOpen(false);
                }}
              >
                {selected && <Check size={13} strokeWidth={2.6} />}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
          <span>{activeTheme?.label || activeTheme?.name}</span>
          <code className="font-['Inter',monospace] text-[10px] font-semibold tracking-wide text-foreground/75">
            {activeTheme?.color}
          </code>
        </div>
      </PopoverContent>
    </Popover>
  );
}
