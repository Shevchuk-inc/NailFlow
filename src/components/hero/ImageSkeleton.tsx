export function ImageSkeleton() {
  return (
    <div className="absolute inset-0 z-10 overflow-hidden bg-gradient-to-br from-[#f7e9f2] via-[#ede6ef] to-[#f0f0f0]">
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-white/40" />
          <div className="mx-auto mt-3 h-3 w-28 rounded-full bg-white/40" />
          <div className="mx-auto mt-2 h-2.5 w-20 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
