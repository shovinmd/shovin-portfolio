export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-obsidian)] px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-[rgba(57,255,20,0.18)]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--neon-primary)]" />
        </div>
        <p className="font-mono text-xs tracking-[0.22em] text-[var(--neon-primary)] uppercase">
          Initializing portfolio...
        </p>
      </div>
    </div>
  );
}
