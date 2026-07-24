import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProfileCard } from "../../components/ProfileCard";
import { RepoList } from "../../components/RepoList";
import { SearchForm } from "../../components/SearchForm";
import {
  GithubApiError,
  getGithubProfile,
  getGithubRepos,
  type GithubProfile,
  type GithubRepo,
} from "../../lib/github";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/user/[username]">): Promise<Metadata> {
  const { username } = await params;
  return {
    title: `${username} · GitHub Profile`,
    description: `GitHub profile and repositories for ${username}`,
  };
}

export default async function UserPage({
  params,
}: PageProps<"/user/[username]">) {
  const { username } = await params;

  let profile: GithubProfile;
  let repos: GithubRepo[];

  try {
    [profile, repos] = await Promise.all([
      getGithubProfile(username),
      getGithubRepos(username),
    ]);
  } catch (error) {
    if (error instanceof GithubApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return (
    <main className="min-h-screen w-full bg-neutral-100 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto mb-6 w-full max-w-md lg:mx-0">
          <Link
            href="/"
            className="text-sm text-neutral-500 hover:text-neutral-900 hover:underline"
          >
            ← Back to search
          </Link>
          <div className="mt-3">
            <SearchForm initialValue={profile.login} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start">
          <div className="w-full max-w-md lg:sticky lg:top-10 lg:w-80 lg:shrink-0">
            <ProfileCard profile={profile} />
          </div>
          <div className="w-full min-w-0 max-w-md lg:max-w-none lg:flex-1">
            <RepoList repos={repos} />
          </div>
        </div>
      </div>
    </main>
  );
}
