import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const buttonClassName =
  "inline-flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50";

/** Solid black button. Renders a native `<button>`. */
export function Button({ className, ...props }: ComponentProps<"button">) {
  return <button className={cn(buttonClassName, className)} {...props} />;
}

/** Same solid black style as `Button`, but rendered as a `next/link` anchor. */
export function ButtonLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return <Link className={cn(buttonClassName, className)} {...props} />;
}
