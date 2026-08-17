"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Toggle theme"
          className="relative w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-400 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <Sun className="size-4 rotate-0 scale-100 transition-all duration-300 ease-[var(--ease-premium)] dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute size-4 rotate-90 scale-0 transition-all duration-300 ease-[var(--ease-premium)] dark:rotate-0 dark:scale-100" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-[10rem] rounded-sm border-neutral-200/80"
      >
        {options.map(({ value, label, icon: Icon }) => {
          const active = theme === value;
          return (
            <DropdownMenuItem
              key={value}
              onClick={() => setTheme(value)}
              className={`gap-2.5 text-[13px] focus:bg-neutral-200 focus:text-neutral-900 ${
                active ? "text-neutral-900" : "text-neutral-600"
              }`}
            >
              <Icon className="size-3.5" />
              {label}
              {active && (
                <Check className="size-3.5 ml-auto text-emerald-700" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
