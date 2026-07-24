"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";

export function SearchForm({ initialValue = "" }: { initialValue?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState(initialValue);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;

    startTransition(() => {
      router.push(`/user/${encodeURIComponent(trimmed)}`);
    });
  }

  const disabled = isPending || username.trim().length === 0;

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2" role="search">
      <label htmlFor="username" className="sr-only">
        GitHub username
      </label>
      <Input
        id="username"
        name="username"
        type="text"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="Enter a GitHub username…"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        className="min-w-0 flex-1"
      />
      <Button type="submit" disabled={disabled} className="shrink-0">
        {isPending ? "Searching…" : "Search"}
      </Button>
    </form>
  );
}
