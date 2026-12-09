import Link from "next/link";
import { packageCategories, themeTours } from "@/lib/constants/site";

/** Friendly 404 body: says what happened and offers the pages people usually want. */
export function NotFoundContent() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">Error 404</p>
      <h1 className="mt-3 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        This page took a wrong turn
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        The page you were looking for has moved or no longer exists. Try one of these, or tell us where you want to go
        and a planner will put a trip together for you.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Back to home
        </Link>
        <Link href="/packages" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground">
          All tour packages
        </Link>
        <Link href="/contact" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground">
          Plan a trip with us
        </Link>
      </div>
      <div className="mt-12 grid gap-8 text-left sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Browse by type</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {packageCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/packages/${c.slug}`} className="text-muted-foreground hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">Popular circuits</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {themeTours.slice(0, 8).map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="text-muted-foreground hover:text-primary">
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
