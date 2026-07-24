import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const inputClassName =
  "rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900";

/** Text input styled to match the app's forms. */
export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(inputClassName, className)} {...props} />;
}
