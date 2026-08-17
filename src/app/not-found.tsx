import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CustomCursor from "@/components/CustomCursor";

export default function NotFound() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-6 md:px-10">
        <section className="min-h-[70vh] flex flex-col justify-center pt-16 pb-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 mb-8">
            404 — Error
          </p>
          <h1 className="display uppercase text-[clamp(2.75rem,12cqw,8rem)] text-neutral-900 @container">
            Page not found
          </h1>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-lg mt-10">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
            Try the homepage or browse the latest writing.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-12">
            <Link
              href="/"
              className="u-link inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:text-emerald-700 transition-colors"
            >
              Back to home
            </Link>
            <Link
              href="/blog"
              className="u-link inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:text-emerald-700 transition-colors"
            >
              Read the blog
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <CustomCursor />
    </div>
  );
}
