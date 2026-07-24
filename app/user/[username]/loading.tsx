export default function Loading() {
  return (
    <main className="min-h-screen w-full bg-neutral-100 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto mb-6 h-10 w-full max-w-md animate-pulse rounded-xl bg-neutral-200 lg:mx-0" />

        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start">
          <div className="h-96 w-full max-w-md animate-pulse rounded-2xl bg-neutral-200 lg:w-80 lg:shrink-0" />

          <div className="grid w-full max-w-md grid-cols-1 gap-3 lg:max-w-none lg:flex-1 lg:grid-cols-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-xl bg-neutral-200"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
