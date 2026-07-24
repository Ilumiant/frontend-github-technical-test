import Link from "next/link";
import { SearchForm } from "./components/SearchForm";
import { defaultUsername } from "./lib/github";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-neutral-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <header className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900">
            GitHub Profile Viewer
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Search for a GitHub username to see their profile and repositories.
          </p>
        </header>

        <div className="mt-6">
          <SearchForm />
        </div>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Try{" "}
          <Link
            href={`/user/${encodeURIComponent(defaultUsername)}`}
            className="font-medium text-blue-600 hover:underline"
          >
            @{defaultUsername}
          </Link>
        </p>
      </div>
    </main>
  );
}
