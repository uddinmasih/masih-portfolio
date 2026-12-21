import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MarginMark } from "@/components/margin-mark";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="container not-found__inner">
        <span className="eyebrow">
          <MarginMark className="eyebrow__mark" />
          <span className="eyebrow__index">404</span>
          <span className="eyebrow__kicker">Page not found</span>
        </span>
        <h1>This page doesn&apos;t exist.</h1>
        <p>
          The page you&apos;re looking for may have moved. Let&apos;s get you back to something
          useful.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="btn btn--primary btn--lg">
            <ArrowLeft size={17} aria-hidden="true" /> Back to home
          </Link>
          <Link href="/#projects" className="btn btn--ghost btn--lg">
            Explore projects <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
