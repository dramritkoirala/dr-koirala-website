export default function Loading() {
  return (
    <div className="container-x flex min-h-[80vh] items-center justify-center pt-32">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-12 w-12">
          <span className="absolute inset-0 border border-navy-200" />
          <span className="absolute inset-0 border-t border-gold-500 animate-spin" />
        </div>
        <span className="overline text-navy-600">Loading…</span>
      </div>
    </div>
  );
}
