import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">404</p>
      <h1 className="mt-4 font-serif text-4xl font-bold text-foreground">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
        We couldn&apos;t find the page you were looking for. It may have moved or the
        link may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Back to Home
        </Link>
        <Link
          href="/rooms"
          className="rounded-full border border-primary px-8 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          View Rooms
        </Link>
      </div>
    </div>
  )
}
