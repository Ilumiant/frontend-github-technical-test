import type { GithubRepo } from "../lib/github";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function RepoCard({ repo }: { repo: GithubRepo }) {
  return (
    <li className="flex flex-col rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <a
          href={repo.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-w-0 break-words font-semibold text-blue-600 hover:underline"
        >
          {repo.name}
        </a>
        {repo.fork ? (
          <span className="shrink-0 rounded-full border border-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-500">
            Fork
          </span>
        ) : null}
      </div>

      {repo.description ? (
        <p className="mt-2 break-words text-sm text-neutral-600">
          {repo.description}
        </p>
      ) : null}

      {repo.topics.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 6).map((topic) => (
            <li
              key={topic}
              className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
            >
              {topic}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-neutral-500">
        {repo.language ? (
          <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-400" />
            {repo.language}
          </span>
        ) : null}
        <span className="tabular-nums">
          ★ {repo.stargazersCount.toLocaleString("en-US")}
        </span>
        <span className="tabular-nums">
          ⑂ {repo.forksCount.toLocaleString("en-US")}
        </span>
        <span>Updated {formatDate(repo.updatedAt)}</span>
      </div>
    </li>
  );
}

export function RepoList({ repos }: { repos: GithubRepo[] }) {
  return (
    <section className="w-full">
      <h2 className="mb-3 flex items-baseline gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">
        Repositories
        <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-600">
          {repos.length}
        </span>
      </h2>

      {repos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 bg-white p-6 text-center text-sm text-neutral-500">
          This user has no public repositories.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </ul>
      )}
    </section>
  );
}
