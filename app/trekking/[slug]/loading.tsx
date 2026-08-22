export default function TrekkingDetailLoading() {
  return (
    <main className="min-h-screen bg-gray-50" aria-busy="true" aria-live="polite">
      <div className="h-[70vh] min-h-[400px] w-full animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 sm:h-[100vh] sm:min-h-[600px]" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_35%]">
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-gray-100" />
            <div className="h-4 w-10/12 animate-pulse rounded bg-gray-100" />
            <div className="h-4 w-9/12 animate-pulse rounded bg-gray-100" />
          </div>
          <div className="h-80 animate-pulse rounded-xl bg-gray-100" />
        </div>
      </div>

      <div className="bg-[#F5F5F5] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-48 animate-pulse rounded bg-gray-200" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl bg-white" />
          ))}
        </div>
      </div>

      <div className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-44 animate-pulse rounded bg-gray-200" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="h-64 animate-pulse rounded-xl bg-gray-100" />
            <div className="h-64 animate-pulse rounded-xl bg-gray-100" />
          </div>
        </div>
      </div>

      <div className="bg-[#F5F5F5] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-56 animate-pulse rounded bg-gray-200" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-lg bg-white" />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-100" />
          <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-100" />
        </div>
      </div>

      <div className="bg-bg-faded py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-40 animate-pulse rounded bg-gray-200" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded bg-white" />
          ))}
        </div>
      </div>

      <div className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <div className="h-8 w-3/4 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />
              <div className="h-10 w-32 animate-pulse rounded-full bg-gray-200" />
            </div>
            <div className="h-40 animate-pulse rounded-xl bg-gray-100" />
          </div>
        </div>
      </div>

      <span className="sr-only">Loading tour details...</span>
    </main>
  );
}