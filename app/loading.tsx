export default function Loading() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-neutral-100 px-4 py-10">
      <div className="w-full max-w-md animate-pulse overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="h-24 bg-neutral-200" />
        <div className="px-6 pb-6">
          <div className="-mt-12 mb-4 flex justify-center">
            <div className="h-24 w-24 rounded-full border-4 border-white bg-neutral-200" />
          </div>
          <div className="mx-auto mb-2 h-5 w-40 rounded bg-neutral-200" />
          <div className="mx-auto h-4 w-24 rounded bg-neutral-200" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-xl border border-neutral-200 bg-neutral-100"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
