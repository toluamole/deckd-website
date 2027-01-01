import Link from "next/link";
import { CONTACT_EMAIL } from "./contact";

export function Footer() {
  return (
    <footer className="flex items-center gap-6 border-t border-rule px-5 py-6 lg:px-16 lg:py-7">
      <span className="flex-1 text-lg leading-6 font-bold">Deckd</span>
      <Link href="/privacy" className="text-[15px] leading-5 text-quiet">
        Privacy
      </Link>
      <Link href="/terms" className="text-[15px] leading-5 text-quiet">
        Terms
      </Link>
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-[15px] leading-5 text-quiet">
        Contact
      </a>
    </footer>
  );
}
