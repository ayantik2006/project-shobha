"use client";

import { useEffect, useId, useState } from "react";
import type { KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * A styled dropdown that keeps the keyboard and screen reader behaviour of a
 * native select. Focus stays on the button; the highlighted option is announced
 * through aria-activedescendant.
 */
export function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const optionId = (i: number) => `${id}-option-${i}`;

  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`${id}-option-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const choose = (i: number) => {
    onChange(options[i]);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    const last = options.length - 1;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }

    if (key === "Tab") return choose(active);

    if (key.length === 1 && key !== " ") {
      // Jump to the next option that starts with the typed letter.
      for (let step = 1; step <= options.length; step++) {
        const i = (active + step) % options.length;
        if (options[i].toLowerCase().startsWith(key.toLowerCase())) {
          setActive(i);
          break;
        }
      }
      return;
    }

    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };

    if (key in moves) setActive(moves[key]);
    else if (key === "Enter" || key === " ") choose(active);
    else if (key === "Escape") setOpen(false);
    else return;

    event.preventDefault();
  };

  return (
    <div>
      <span
        id={`${id}-label`}
        className="mb-1.5 block text-sm font-medium text-[#22372E]"
      >
        {label}
      </span>
      <div className="relative">
        <button
          type="button"
          role="combobox"
          aria-labelledby={`${id}-label`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? optionId(active) : undefined}
          onClick={(event) => {
            // Safari does not focus buttons on click, and blur closes the list.
            event.currentTarget.focus();
            if (open) setOpen(false);
            else show();
          }}
          onKeyDown={onKeyDown}
          onBlur={() => setOpen(false)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#D8CEBA] bg-white px-3.5 py-2.5 text-left text-base text-[#172B23] outline-none transition-colors hover:border-[#BFB196] focus-visible:border-[#0E3B2C] focus-visible:ring-2 focus-visible:ring-[#D6B265]/40 aria-expanded:border-[#0E3B2C] sm:text-sm"
        >
          <span className="truncate">{value}</span>
          <ChevronDown
            aria-hidden
            className={`size-4 shrink-0 text-[#8F6B1D] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          hidden={!open}
          // Keeps focus on the button while the list is clicked or scrolled.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-72 animate-[fadeIn_0.15s_ease-out] overflow-auto rounded-xl border border-[#D8CEBA] bg-white p-1.5 shadow-lg shadow-[#0E3B2C]/12"
        >
          {options.map((option, i) => (
            <li
              key={option}
              id={optionId(i)}
              role="option"
              aria-selected={option === value}
              onClick={() => choose(i)}
              onPointerMove={() => setActive(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm ${
                i === active ? "bg-[#F4EFE6]" : ""
              } ${option === value ? "font-semibold text-[#0E3B2C]" : "text-[#31463D]"}`}
            >
              {option}
              {option === value && (
                <Check aria-hidden className="size-4 shrink-0 text-[#8F6B1D]" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
