import Image from "next/image";
import { WaitlistForm } from "./_components/waitlist-form";

/*
 * Landing page, built from two Paper artboards:
 *   "Waitlist page, phone"  (390px)  -> below the lg breakpoint (1024px)
 *   "Waitlist page, laptop" (1440px) -> lg and up
 * Phone-only images live in /images/mobile.
 */

function Tag({
  title,
  note,
  dark = false,
  size = "sm",
  className = "",
}: {
  title: string;
  note?: string;
  dark?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  const md = size === "md";
  return (
    <div
      className={`absolute flex flex-col ${
        md ? "rounded-2xl px-[15px] py-[9px]" : "rounded-[15px] px-[13px] py-2"
      } ${dark ? "bg-ink" : "bg-white"} ${className}`}
    >
      <span
        className={`font-semibold ${md ? "text-[15px] leading-5" : "text-sm leading-[18px]"} ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </span>
      {note && (
        <span
          className={`${md ? "text-sm leading-[18px]" : "text-[13px] leading-[17px]"} ${
            dark ? "text-white" : "text-quiet"
          }`}
        >
          {note}
        </span>
      )}
    </div>
  );
}

function Photo({
  src,
  alt,
  className = "",
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative shrink-0 overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

function Header() {
  return (
    <header className="flex h-20 items-center px-5 lg:h-[104px] lg:px-16">
      <span className="flex-1 text-[23px] leading-7 font-bold tracking-[-0.025em] lg:text-[26px] lg:leading-8">
        Deckd
      </span>
      <nav className="hidden gap-9 text-base leading-[22px] font-medium lg:flex">
        <a href="#styling">Styling</a>
        <a href="#how-it-works">How it works</a>
        <a href="#waitlist">Privacy</a>
      </nav>
      <div className="flex justify-end lg:flex-1">
        <a
          href="#waitlist"
          className="flex h-12 shrink-0 items-center justify-center rounded-[28px] bg-ink px-6 text-base leading-[22px] font-semibold text-white"
        >
          <span className="lg:hidden">Join</span>
          <span className="hidden lg:inline">Join the waitlist</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="flex flex-col items-center gap-5 px-5 pt-8 lg:gap-[26px] lg:px-6 lg:pt-[52px]">
      <h1 className="flex flex-col items-center text-center text-[50px] leading-[54px] font-medium tracking-[-0.04em] lg:text-[96px] lg:leading-[102px]">
        <span>Your clothes.</span>
        <span className="text-fade">Styled your way.</span>
      </h1>
      <p className="max-w-[560px] text-center text-lg leading-[27px] text-quiet lg:text-[21px] lg:leading-[31px]">
        Tuck it, layer it, tie it, sling it. See every idea on a model of you
        before you get dressed.
      </p>
      <WaitlistForm />
      {/* Empty 100px spacer from the laptop design */}
      <div className="hidden h-[100px] w-[100px] shrink-0 lg:block" />
      <span className="text-[15px] leading-5 text-quiet">
        Coming to iPhone and Android.
      </span>
    </section>
  );
}

/* Both collages sit on a fixed canvas (390px / 1440px) centred in the page,
   so any extra width is empty space and any missing width crops the edges. */
function CollagePhone() {
  return (
    <section className="relative h-[560px] shrink-0 overflow-clip lg:hidden">
      <div className="absolute top-0 left-1/2 h-[560px] w-[390px] -translate-x-1/2">
        <div className="absolute top-[130px] -left-[95px] h-[580px] w-[580px] rounded-full border-[1.5px] border-[#D5E5DB]" />
        <div className="absolute top-[180px] -left-[45px] h-[480px] w-[480px] rounded-full bg-[linear-gradient(in_oklab_180deg,#FCEFEA_0%,#FBE9A6_52%)]" />

        <div className="absolute top-[50px] left-[65px] flex h-[570px] w-[260px] rounded-[58px] bg-ink p-3">
          <div className="relative grow overflow-clip rounded-[46px] bg-[#EDEEF2]">
            <Image
              src="/images/mobile/hero-model.avif"
              alt="A model of you wearing an open jacket"
              fill
              sizes="236px"
              priority
              className="object-cover"
            />
            <Tag dark title="Jacket" note="Worn open" className="top-[84px] left-[138px]" />
          </div>
        </div>

        <div className="absolute top-40 left-3 flex w-[158px] justify-center rounded-[26px] bg-orchid py-2.5">
          <span className="text-[15px] leading-5 font-semibold">Off the shoulders</span>
        </div>

        <div className="absolute top-[416px] left-3 flex w-[214px] flex-col gap-2.5 rounded-[26px] bg-butter p-3.5">
          <span className="text-base leading-[21px] font-semibold">One jacket, three ways</span>
          <div className="flex gap-2">
            {[1, 2, 3].map((n) => (
              <Photo
                key={n}
                src={`/images/mobile/jacket-way-${n}.avif`}
                alt={`Jacket styled way ${n}`}
                sizes="56px"
                className="h-[72px] w-14 rounded-[14px]"
              />
            ))}
          </div>
        </div>

        <div className="absolute top-[282px] left-[212px] flex w-[166px] flex-col gap-2.5 rounded-[26px] border border-card-rule bg-white p-3 shadow-[0_14px_30px_#1413121F]">
          <Photo src="/images/mobile/friend-look.avif" alt="An outfit a friend put together" sizes="140px" className="h-[84px] w-[140px] rounded-[14px]" />
          <div className="flex items-center gap-2">
            <Photo src="/images/mobile/friend-avatar.avif" alt="Kemi" sizes="28px" className="h-7 w-7 rounded-full" />
            <span className="flex-1 text-sm leading-[18px] font-semibold">Kemi styled you</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CollageLaptop() {
  return (
    <section className="relative hidden h-[660px] shrink-0 overflow-clip lg:block">
      <div className="absolute top-0 left-1/2 h-[660px] w-[1440px] -translate-x-1/2">
        <div className="absolute top-[130px] left-[210px] h-[1020px] w-[1020px] rounded-full border-[1.5px] border-[#D5E5DB]" />
        <div className="absolute top-[220px] left-[310px] h-[820px] w-[820px] rounded-full bg-[linear-gradient(in_oklab_180deg,#FCEFEA_0%,#FBE9A6_52%)]" />

        {/* Phone */}
        <div className="absolute top-11 left-[524px] flex h-[676px] w-[392px] rounded-[58px] bg-ink p-3">
          <div className="relative grow overflow-clip rounded-[46px] bg-[#EDEEF2]">
            <Image
              src="/images/hero-model.avif"
              alt="A model of you wearing an open jacket, white top, belt and bangles"
              fill
              sizes="368px"
              className="object-cover"
            />
            <Tag dark title="Jacket" note="Worn open" className="top-[150px] left-[250px]" />
            <Tag title="White top" note="Loose" className="top-[318px] left-[22px]" />
            <Tag title="Belt" note="Buckle in front" className="top-[400px] left-4" />
            <Tag title="Bangles" note="Left wrist" className="top-[476px] left-[244px]" />
          </div>
        </div>

        {/* Denim jacket */}
        <div className="absolute top-6 left-[262px] flex w-[190px] overflow-clip rounded-[26px] bg-[#EEF0F4]">
          <Photo src="/images/denim-jacket.avif" alt="Denim jacket" sizes="190px" className="h-[212px] w-[190px]" />
          <div className="absolute top-3.5 left-3.5 flex rounded-2xl bg-white px-[13px] py-1.5">
            <span className="text-sm leading-[18px] font-semibold">Denim jacket</span>
          </div>
        </div>

        <div className="absolute top-[262px] left-[316px] flex w-[176px] justify-center rounded-[26px] bg-orchid py-3">
          <span className="text-base leading-[22px] font-semibold">Off the shoulders</span>
        </div>

        {/* One jacket, three ways */}
        <div className="absolute top-[348px] left-[92px] flex w-[322px] flex-col gap-3.5 rounded-[26px] bg-butter p-5">
          <span className="text-[22px] leading-7 font-semibold">One jacket, three ways</span>
          <div className="flex gap-2">
            {[1, 2, 3].map((n) => (
              <Photo
                key={n}
                src={`/images/jacket-way-${n}.avif`}
                alt={`Jacket styled way ${n}`}
                sizes="88px"
                className="h-[112px] w-[88px] rounded-[14px]"
              />
            ))}
          </div>
        </div>

        {/* 6 pieces */}
        <div className="absolute top-[34px] left-[984px] flex w-[306px] items-center overflow-clip rounded-[26px] bg-leaf py-6 pl-[26px]">
          <div className="flex w-[130px] shrink-0 flex-col gap-0.5">
            <span className="text-[52px] leading-14 font-medium tracking-[-0.04em]">6</span>
            <span className="text-[17px] leading-[23px] font-semibold">
              pieces
              <br />
              you own
            </span>
          </div>
          <Photo src="/images/pieces.avif" alt="Clothes you own" sizes="130px" className="h-32 w-[130px] rounded-[20px]" />
        </div>

        {/* Friend styled you */}
        <div className="absolute top-[270px] left-[1046px] flex w-[280px] flex-col gap-3 rounded-[26px] border border-card-rule bg-white p-3 shadow-[0_18px_40px_#1413121A]">
          <Photo src="/images/friend-look.avif" alt="An outfit a friend put together" sizes="256px" className="h-[174px] w-64 rounded-2xl" />
          <div className="flex items-center gap-2.5">
            <Photo src="/images/friend-avatar.avif" alt="Kemi" sizes="36px" className="h-9 w-9 rounded-full" />
            <span className="flex-1 text-[15px] leading-5 font-semibold">Kemi styled you</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
              <path
                d="M12 20 C4 14.5 3 10.5 3 8.5 A4.5 4.5 0 0 1 12 7 A4.5 4.5 0 0 1 21 8.5 C21 10.5 20 14.5 12 20Z"
                className="fill-heart"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

const STYLES = ["Tuck", "Layer", "Tie", "Carry", "Your own way"];
const TUCKS = [
  { name: "Out", file: "tuck-out" },
  { name: "Full tuck", file: "tuck-full", selected: true },
  { name: "Knotted", file: "tuck-knotted" },
];
const FITS = [{ name: "Neat" }, { name: "Easy", selected: true }, { name: "Slouchy" }];

/* Swaps in the phone crop of an image below lg. */
function ResponsiveBg({ file, alt, laptopSizes }: { file: string; alt: string; laptopSizes: string }) {
  return (
    <>
      <Image src={`/images/mobile/${file}.avif`} alt={alt} fill sizes="100vw" className="object-cover lg:hidden" />
      <Image src={`/images/${file}.avif`} alt={alt} fill sizes={laptopSizes} className="hidden object-cover lg:block" />
    </>
  );
}

function Styling() {
  return (
    <section
      id="styling"
      className="flex flex-col items-center gap-6 px-4 pt-20 lg:gap-8 lg:px-16 lg:pt-[120px]"
    >
      <h2 className="max-w-[860px] text-center text-[33px] leading-10 font-medium tracking-[-0.025em] lg:text-[60px] lg:leading-[66px] lg:tracking-[-0.04em]">
        It’s not what you wear.
        <br />
        It’s how you wear it.
      </h2>

      <div className="flex w-full max-w-[358px] gap-1 overflow-x-auto rounded-[29px] bg-track p-[5px] [scrollbar-width:none] lg:w-auto lg:max-w-full">
        {STYLES.map((label, i) => (
          <span
            key={label}
            className={`flex h-12 shrink-0 items-center rounded-3xl px-[22px] text-base leading-[22px] ${
              i === 0 ? "bg-white font-semibold" : "font-medium"
            }`}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="relative flex h-[620px] w-full max-w-[358px] items-end justify-center overflow-clip rounded-[32px] pb-3 lg:h-[720px] lg:max-w-[1312px] lg:items-center lg:justify-end lg:rounded-[40px] lg:px-8 lg:pb-0">
        <ResponsiveBg file="tuck-scene" alt="Someone trying a tucked-in look" laptopSizes="1312px" />
        <div className="relative flex w-[334px] flex-col gap-4 rounded-[30px] bg-white p-[18px] lg:w-[456px] lg:p-7">
          <span className="text-2xl leading-[30px] font-semibold tracking-[-0.025em]">
            How do you want to tuck it?
          </span>
          <div className="flex gap-1">
            {TUCKS.map((t) => (
              <div key={t.name} className="flex flex-col gap-1.5">
                <div
                  className={`flex rounded-[19px] border-[2.5px] p-[3px] ${
                    t.selected ? "border-ink" : "border-transparent"
                  }`}
                >
                  <div className="relative h-[112px] w-[86px] shrink-0 overflow-hidden rounded-[14px] lg:h-[156px] lg:w-[120px]">
                    <ResponsiveBg file={t.file} alt={t.name} laptopSizes="120px" />
                  </div>
                </div>
                <span className={`pl-1.5 text-[15px] leading-5 ${t.selected ? "font-bold" : "font-medium"}`}>
                  {t.name}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            {FITS.map((f) => (
              <span
                key={f.name}
                className={`flex h-[42px] items-center rounded-[21px] px-[17px] text-[15px] leading-5 font-medium ${
                  f.selected ? "bg-ink text-white" : "bg-page"
                }`}
              >
                {f.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Phone: three stacked cards, photo on top. Order differs from laptop. */
function HowItWorksPhone() {
  return (
    <section className="mx-auto flex w-full max-w-[390px] flex-col gap-3.5 px-4 pt-20 lg:hidden">
      <div className="relative flex flex-col overflow-clip rounded-[32px] bg-blush">
        <Photo src="/images/mobile/photograph-closet.avif" alt="A pink shirt on a hanger" sizes="358px" className="h-80 w-full" />
        <div className="flex flex-col gap-2 px-[22px] pt-[22px] pb-[26px]">
          <h3 className="text-[27px] leading-8 font-semibold tracking-[-0.025em]">Photograph what you own</h3>
          <p className="text-[17px] leading-[25px] text-quiet-strong">
            Hang it up, take a photo, and Deckd sorts it for you.
          </p>
        </div>
        <Tag title="Pink shirt" note="Saved to Tops" className="top-[252px] left-[222px]" />
      </div>

      <div className="relative flex h-[580px] shrink-0 items-end overflow-clip rounded-[32px] bg-[#C8401C] p-3">
        <Image
          src="/images/mobile/see-it-on-you.avif"
          alt="Your model in a black top and wide trousers"
          fill
          sizes="358px"
          className="object-cover"
        />
        <div className="relative flex grow flex-col gap-2 rounded-3xl bg-white px-[22px] pt-[22px] pb-[26px]">
          <h3 className="text-[27px] leading-8 font-semibold tracking-[-0.025em]">See it on you first</h3>
          <p className="text-[17px] leading-[25px] text-quiet">Your model has your shape and skin tone.</p>
        </div>
        <Tag title="Black top" note="Tucked in" className="top-[190px] left-3.5" />
        <Tag title="Wide trousers" note="High on the waist" className="top-[300px] left-[218px]" />
      </div>

      <div className="relative flex flex-col overflow-clip rounded-[32px] bg-ink">
        <Photo src="/images/mobile/ask-a-friend.avif" alt="A friend giving styling advice" sizes="358px" className="h-80 w-full" />
        <div className="flex flex-col gap-2 px-[22px] pt-[22px] pb-[26px]">
          <h3 className="text-[27px] leading-8 font-semibold tracking-[-0.025em] text-white">Stuck? Ask a friend</h3>
          <p className="text-[17px] leading-[25px] text-quiet-light">
            They open your closet from a link and style you.
          </p>
        </div>
        <div className="absolute top-[262px] left-5 flex rounded-[22px] bg-butter px-[17px] py-3">
          <span className="text-base leading-[22px] font-semibold">Tuck it in. Trust me.</span>
        </div>
      </div>
    </section>
  );
}

function HowItWorksLaptop() {
  return (
    <section
      className="mx-auto hidden w-full max-w-[1440px] gap-5 px-16 pt-[120px] lg:flex"
    >
      {/* See it on you first */}
      <div className="relative flex h-[780px] w-[640px] shrink-0 items-end overflow-clip rounded-[40px] bg-[#C8401C] p-5">
        <Image
          src="/images/see-it-on-you.avif"
          alt="Your model in a black top and wide trousers"
          fill
          sizes="640px"
          className="object-cover"
        />
        <div className="relative flex grow flex-col gap-2 rounded-[28px] bg-white px-7 py-[26px]">
          <h3 className="text-[34px] leading-10 font-semibold tracking-[-0.025em]">See it on you first</h3>
          <p className="text-lg leading-[27px] text-quiet">
            Your model has your shape and skin tone, so you know it works before you get dressed.
          </p>
        </div>
        <Tag size="md" title="Black top" note="Tucked in" className="top-[236px] left-[66px]" />
        <Tag size="md" title="Wide trousers" note="High on the waist" className="top-[400px] left-[442px]" />
      </div>

      <div className="flex w-[652px] shrink-0 flex-col gap-5">
        {/* Photograph what you own */}
        <div className="relative flex h-[380px] overflow-clip rounded-[40px] bg-blush">
          <div className="flex w-[312px] shrink-0 flex-col justify-end gap-2.5 pt-8 pr-6 pb-[34px] pl-8">
            <h3 className="text-[34px] leading-10 font-semibold tracking-[-0.025em]">Photograph what you own</h3>
            <p className="text-lg leading-[27px] text-quiet-strong">
              Hang it up, take a photo, and Deckd sorts it for you.
            </p>
          </div>
          <Photo src="/images/photograph-closet.avif" alt="A pink shirt on a hanger" sizes="340px" className="h-[380px] w-[340px]" />
          <Tag size="md" title="Pink shirt" note="Saved to Tops" className="top-[306px] left-[500px]" />
        </div>

        {/* Stuck? Ask a friend */}
        <div className="relative flex h-[380px] overflow-clip rounded-[40px] bg-ink">
          <Photo src="/images/ask-a-friend.avif" alt="A friend giving styling advice" sizes="340px" className="h-[380px] w-[340px]" />
          <div className="flex w-[312px] shrink-0 flex-col justify-end gap-2.5 px-7 pt-8 pb-[34px]">
            <h3 className="text-[34px] leading-10 font-semibold tracking-[-0.025em] text-white">Stuck? Ask a friend</h3>
            <p className="text-lg leading-[27px] text-quiet-light">
              They open your closet from a link and style you.
            </p>
          </div>
          <div className="absolute top-10 left-[308px] flex rounded-3xl bg-butter px-5 py-3.5">
            <span className="text-[17px] leading-[23px] font-semibold">Tuck it in. Trust me.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section
      id="waitlist"
      className="flex flex-col items-center gap-[22px] px-5 py-24 lg:gap-[26px] lg:px-16 lg:py-[140px]"
    >
      <h2 className="flex flex-col items-center text-center text-[35px] leading-11 font-medium tracking-[-0.025em] lg:text-[76px] lg:leading-[92px] lg:tracking-[-0.04em]">
        <span>Be first</span>
        <span className="text-fade">into the fitting room.</span>
      </h2>
      <WaitlistForm />
      <p className="text-center text-[15px] leading-[22px] text-quiet">
        One email when it’s ready. Your closet stays private unless you share it.
      </p>
      <div className="grid w-full max-w-[350px] grid-cols-2 gap-2.5 pt-9 lg:flex lg:max-w-none lg:w-auto lg:gap-5 lg:pt-[60px]">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="relative aspect-[170/220] w-full shrink-0 overflow-hidden rounded-3xl lg:aspect-auto lg:h-[420px] lg:w-[313px] lg:rounded-[32px]"
          >
            <ResponsiveBg file={`gallery-${n}`} alt={`Outfit styled in Deckd ${n}`} laptopSizes="313px" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex items-center gap-6 border-t border-rule px-5 py-6 lg:px-16 lg:py-7">
      <span className="flex-1 text-lg leading-6 font-bold">Deckd</span>
      <a href="#waitlist" className="text-[15px] leading-5 text-quiet">
        Privacy
      </a>
      <a href="#contact" className="text-[15px] leading-5 text-quiet">
        Contact
      </a>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col overflow-clip bg-white">
      <Header />
      <Hero />
      <CollagePhone />
      <CollageLaptop />
      <Styling />
      <div id="how-it-works">
        <HowItWorksPhone />
        <HowItWorksLaptop />
      </div>
      <FinalCta />
      <Footer />
    </main>
  );
}
