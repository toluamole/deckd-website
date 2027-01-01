import Link from "next/link";

export function Header() {
  return (
    <header className="flex h-20 items-center px-5 lg:h-[104px] lg:px-16">
      <div className="flex-1">
        <Link href="/" className="text-[23px] leading-7 font-bold tracking-[-0.025em] lg:text-[26px] lg:leading-8">
          Deckd
        </Link>
      </div>
      <nav className="hidden gap-9 text-base leading-[22px] font-medium lg:flex">
        <Link href="/#styling">Styling</Link>
        <Link href="/#how-it-works">How it works</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
      <div className="flex justify-end lg:flex-1">
        <Link
          href="/#waitlist"
          className="flex h-12 shrink-0 items-center justify-center rounded-[28px] bg-ink px-6 text-base leading-[22px] font-semibold text-white"
        >
          <span className="lg:hidden">Join</span>
          <span className="hidden lg:inline">Join the waitlist</span>
        </Link>
      </div>
    </header>
  );
}
