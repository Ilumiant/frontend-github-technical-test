import { ButtonLink } from "../../components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-neutral-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-lg font-bold text-neutral-900">User not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          We couldn&apos;t find a GitHub user with that username. Check the
          spelling and try again.
        </p>
        <ButtonLink href="/" className="mt-6">
          Back to search
        </ButtonLink>
      </div>
    </main>
  );
}
