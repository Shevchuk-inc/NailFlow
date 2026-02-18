export function ImageErrorFallback() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-[#f7e9f2] via-[#e6dde8] to-[#f0f0f0] p-8">
      <div className="text-center">
        <div className="mb-4 text-6xl">💅</div>
        <p className="text-sm font-medium text-neutral-700">Преміум манікюр</p>
        <p className="mt-1 text-xs text-neutral-500">Святопетрівське</p>
      </div>
    </div>
  );
}
