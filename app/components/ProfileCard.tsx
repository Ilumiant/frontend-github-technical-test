import Image from "next/image";
import type { GithubProfile } from "../lib/github";
import { ButtonLink } from "./ui/Button";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
      <span className="text-xl font-bold tabular-nums text-neutral-900">
        {value.toLocaleString("en-US")}
      </span>
      <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">
        {label}
      </span>
    </div>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  if (!children) return null;
  return (
    <li className="flex items-center gap-2 text-sm text-neutral-700">
      <span className="font-semibold text-neutral-500">{label}:</span>
      <span>{children}</span>
    </li>
  );
}

function formatBlogUrl(blog: string): string | null {
  if (!blog) return null;
  return blog.startsWith("http") ? blog : `https://${blog}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}

export function ProfileCard({ profile }: { profile: GithubProfile }) {
  const blogUrl = formatBlogUrl(profile.blog ?? "");
  const displayName = profile.name ?? profile.login;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <div className="h-24 bg-gradient-to-r from-neutral-800 to-neutral-600" />

      <div className="px-6 pb-6">
        <div className="-mt-12 mb-4 flex justify-center">
          <Image
            src={profile.avatarUrl}
            alt={`${displayName}'s avatar`}
            width={96}
            height={96}
            priority
            className="rounded-full border-4 border-white bg-neutral-200 object-cover"
          />
        </div>

        <header className="text-center">
          <h1 className="text-xl font-bold text-neutral-900">{displayName}</h1>
          <a
            href={profile.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-neutral-900 hover:underline"
          >
            @{profile.login}
          </a>
          {profile.bio ? (
            <p className="mx-auto mt-3 max-w-xs text-sm text-neutral-600">
              {profile.bio}
            </p>
          ) : null}
        </header>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Stat label="Repos" value={profile.publicRepos} />
          <Stat label="Followers" value={profile.followers} />
          <Stat label="Following" value={profile.following} />
          <Stat label="Gists" value={profile.publicGists} />
        </div>

        <ul className="mt-6 space-y-2">
          <Detail label="Company">{profile.company}</Detail>
          <Detail label="Location">{profile.location}</Detail>
          <Detail label="Twitter">
            {profile.twitterUsername ? `@${profile.twitterUsername}` : null}
          </Detail>
          <Detail label="Blog">
            {blogUrl ? (
              <a
                href={blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {blogUrl.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
          </Detail>
          <Detail label="Member since">{formatDate(profile.createdAt)}</Detail>
        </ul>

        <ButtonLink
          href={profile.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full"
        >
          View profile on GitHub
        </ButtonLink>
      </div>
    </div>
  );
}
