export default function TourDetailLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50" aria-busy="true" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
        <span className="text-sm font-medium text-gray-500">Loading...</span>
      </div>
      <span className="sr-only">Loading tour details...</span>
    </div>
  );
}
