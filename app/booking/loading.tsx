export default function BookingLoading() {
  return (
    <main className="min-h-screen bg-gray-50" aria-busy="true" aria-live="polite">
      <div className="h-72 w-full animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 sm:h-80" />

      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-6">
              <div className="h-32 animate-pulse rounded-2xl bg-gray-100" />
              <div className="h-[520px] animate-pulse rounded-2xl bg-gray-100" />
            </div>
            <div className="h-[520px] animate-pulse rounded-2xl bg-gray-100" />
          </div>
        </div>
      </section>
      <span className="sr-only">Loading booking page...</span>
    </main>
  );
}