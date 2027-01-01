import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "../_components/contact";
import { Footer } from "../_components/footer";
import { Header } from "../_components/header";

export const metadata: Metadata = {
  title: "Privacy at Deckd",
  description: "What Deckd keeps about you, who sees it, where it goes, and how to delete it.",
};

/*
 * Everything here describes what the app and the API really do. When one of them starts to keep,
 * send or share something else, change this page and its date first.
 */
const UPDATED = "1 January 2027";

const SHORT = [
  {
    title: "Your closet is private",
    text: "Nobody sees it until you share it. You choose who, what and for how long.",
    colour: "bg-butter",
  },
  {
    title: "Your own photos stay yours",
    text: "They are only used to make your model. Friends never see them.",
    colour: "bg-mint",
  },
  {
    title: "We don’t sell your information",
    text: "There are no ad trackers, in the app or on this website.",
    colour: "bg-orchid",
  },
  {
    title: "You can delete it all",
    text: "Your photos, your model or your whole account, right in the app.",
    colour: "bg-blush",
  },
];

const KEPT: [what: string, howLong: string][] = [
  ["Your account, closet, looks and boards", "Until you delete them, or your account"],
  ["Photos of you, your model and your measurements", "Until you delete them, or your account"],
  ["Photos of an outfit you have changed since", "30 days"],
  ["The list of notifications in the app", "90 days"],
  ["Records of pictures the AI made, without the pictures", "30 days"],
  ["How many AI pictures you made this month, under a scrambled code", "Until the month is over, even if you delete your account"],
  ["Sign-in codes", "5 minutes"],
  ["Being signed in on a phone", "30 days after you last used it"],
  ["Our servers’ logs", "7 days"],
  ["Backups of our database, which has no photos in it", "Up to 30 days"],
  ["What OpenAI keeps to check for misuse", "Up to 30 days"],
  ["Your email on the waitlist", "Until you leave with the link in our email, or ask us"],
];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        Deckd is an app to style the clothes you already own, with the friends whose taste you trust. This page is about
        the Deckd app, its App Clip and Messages extension, the page a friend’s link opens, and this website. “We” means
        Deckd. For anything about your information, write to <Mail />.
      </p>
    ),
  },
  {
    id: "what-we-keep",
    title: "What we keep",
    body: (
      <>
        <h3>What you give us</h3>
        <List>
          <li>
            <b>Your account:</b> your name and email, and a profile photo if you add one.
          </li>
          <li>
            <b>Your clothes:</b> the photos you add, and what you say about each piece, such as its size, fabric, notes,
            price or a link to the shop.
          </li>
          <li>
            <b>Your model, if you make one:</b> photos of you, your measurements and sizes, and that you said you are 18
            or over. You can also use a ready-made model and give us none of this.
          </li>
          <li>
            <b>What you make:</b> looks, boards, moods, plans, wishes and posts.
          </li>
          <li>
            <b>What you and your friends send each other:</b> looks, notes and requests, and the names you give your
            friends. Someone who styles you without an account gives us only the looks and notes they send.
          </li>
          <li>
            <b>The waitlist:</b> your email, if you join it here.
          </li>
        </List>
        <p>Deckd only gets the photos you take or choose in it. It can’t look through the rest of your photos.</p>
        <h3>What comes with using Deckd</h3>
        <List>
          <li>Your time zone, and an address for your phone’s notifications if you turn them on.</li>
          <li>
            How many AI pictures you made today and this month, so we can keep to the limits. We count them under a
            scrambled code made from your email.
          </li>
          <li>
            Your internet address. It is used for a moment to stop anyone from trying too often, and we only save it
            scrambled.
          </li>
          <li>
            Logs that say which part of Deckd was used and whether it worked. They never have your name, email, photos,
            notes or measurements in them.
          </li>
        </List>
        <p>We don’t ask for your location or your contacts, and we don’t follow you in other apps or on other websites.</p>
      </>
    ),
  },
  {
    id: "why",
    title: "What we use it for",
    body: (
      <>
        <List>
          <li>To run Deckd: your closet, your looks, seeing them on you, and styling with friends.</li>
          <li>To send you sign-in codes, and to tell you about requests, looks and photos that are ready.</li>
          <li>To keep Deckd safe: limits, reports, and checking posts that have something for sale.</li>
          <li>To know what the AI costs us.</li>
        </List>
        <p>
          We use what Deckd needs to do what you ask of it. Photos of you, your measurements and notifications are only
          used if you choose to add them or turn them on, and you can take that back at any time. We don’t use your
          information for ads.
        </p>
      </>
    ),
  },
  {
    id: "photos-and-ai",
    title: "Photos and AI",
    body: (
      <>
        <p>
          Deckd’s pictures and suggestions are made by OpenAI, a company in the United States. We ask you before anything
          of yours goes there the first time, and again before we send a photo of you. Then we send only what each job
          needs:
        </p>
        <List>
          <li>
            <b>When you add a piece:</b> its photo, to cut it out and to recognise what it is.
          </li>
          <li>
            <b>When you make your model:</b> the photos of you and your measurements. First it checks that the photo shows
            one person, from head to toe, who looks like an adult.
          </li>
          <li>
            <b>When you see a look on you:</b> the picture of your model and the pieces, and how they are worn. The same
            happens when a friend you shared your model with tries a look on you.
          </li>
          <li>
            <b>When you ask for ideas:</b> the mood you described, its photos, and a list of what is in your closet.
          </li>
        </List>
        <p>
          You can turn AI off at any time: in the app, go to Me, then Photos and privacy. From then on we send nothing of
          yours to OpenAI. Friends can’t try looks on you, nobody can try on clothes you lent or posted, and you add new
          pieces by hand.
        </p>
        <p>
          We don’t send your name or email with it, only a scrambled code. OpenAI says it doesn’t use this to train its
          models, and keeps it for up to 30 days to check for misuse. If its checks find something that may be against the
          law or its rules, it can keep that longer and have someone look at it.
        </p>
        <p>
          AI makes mistakes. A picture can show a colour, a fit or a body a little differently from real life. If you’d
          rather not send photos of yourself, use a ready-made model.
        </p>
        <p>
          Finding your clothes with the iPhone’s visual intelligence happens on your iPhone. The copy it searches is
          deleted when you log out.
        </p>
      </>
    ),
  },
  {
    id: "who-sees-it",
    title: "Who can see it",
    body: (
      <>
        <List>
          <li>
            <b>Friends you ask to style you</b> see what you choose, such as your closet and your model, until the day you
            pick or until you stop sharing. Anyone who has the link you send can open it, so only send it to people you
            trust.
          </li>
          <li>
            <b>Friends in Deckd</b> see your name and profile photo, and nothing else until you ask them.
          </li>
          <li>
            <b>Your measurements</b> only go to the one person you ask, and only if you turn that on. Your sizes go to
            nobody: a friend only learns which of their own clothes would fit you.
          </li>
          <li>
            <b>The photos of you</b> that your model was made from are never shown to anyone else.
          </li>
          <li>
            <b>Everyone on Deckd</b> can see what you post in Discover, and your page if you have one. A post is a copy.
            The closet or look it came from stays private.
          </li>
          <li>
            <b>The Deckd team</b> checks posts with something for sale, and posts or people someone reports. The few who
            run Deckd can also see names, emails and how much the AI was used.
          </li>
        </List>
        <p>
          An email about a look can have pictures in it. Their addresses work for 30 days without signing in, so think
          before you forward one.
        </p>
      </>
    ),
  },
  {
    id: "companies",
    title: "Companies that help us",
    body: (
      <>
        <p>We share your information only with the companies Deckd runs on, and only for what they do for us:</p>
        <List>
          <li>
            <b>Cloudflare</b> runs our servers, keeps our database and pictures, and sends our emails.
          </li>
          <li>
            <b>OpenAI</b> makes the pictures and suggestions, as described above.
          </li>
          <li>
            <b>Expo, Apple and Google</b> bring notifications to your phone. Those can have a friend’s name in them, but
            never notes or details.
          </li>
        </List>
        <p>
          They have to protect your information as well as we promise here. They work in several countries, among them the
          United States, so your information may be handled outside the country you live in.
        </p>
        <p>
          We would also share information if the law makes us, and only what it asks for. If you tap a link to a shop, you
          leave Deckd, and the shop’s own rules count there.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <dl className="flex flex-col">
        {KEPT.map(([what, howLong]) => (
          <div
            key={what}
            className="flex flex-col gap-0.5 border-t border-rule py-3.5 last:border-b lg:flex-row lg:gap-8"
          >
            <dt className="font-medium lg:flex-1">{what}</dt>
            <dd className="text-quiet lg:w-[280px]">{howLong}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "delete",
    title: "Deleting your information",
    body: (
      <>
        <List>
          <li>
            <b>Photos of you, your model and measurements:</b> in the app, go to Me, then Photos and privacy.
          </li>
          <li>
            <b>What someone can see:</b> in the same place, tap their name and stop sharing. It ends at once.
          </li>
          <li>
            <b>Your account:</b> go to Me, then Account, then “Delete my account”. Your closet, photos, model, looks,
            boards and posts are deleted straight away, and can’t be brought back. If you signed in a while ago, you have
            to do that again first.
          </li>
        </List>
        <p>
          Looks you already sent to friends stay in their closets, with the first name they know you by. If you can’t use
          the app any more, write to <Mail /> from the email of your account, and we’ll delete it for you.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Wherever you live, you can ask us for a copy of your information, to correct it, to delete it, or to stop using
          it in some way. Write to <Mail /> from the email of your account. We answer within 30 days, and it’s free.
        </p>
        <p>
          You can stop our emails, apart from sign-in codes, with the link at the bottom of each one. You can also turn off
          notifications in your phone’s settings, and log out on your other phones under Me, then Account. If you’re not happy with our answer, you can complain to the data protection authority where you live. In Nigeria that is the Nigeria
          Data Protection Commission.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Deckd isn’t made for children. You have to be 18 or over to add photos of yourself, and we refuse photos of anyone
        who may be younger. If you think a child is using Deckd, tell us and we’ll delete the account.
      </p>
    ),
  },
  {
    id: "safety",
    title: "How we protect it",
    body: (
      <p>
        Everything travels encrypted. There is no password to steal, because you sign in with a code that works once. Codes
        and sharing links are only saved scrambled, so a copy of our database couldn’t be used to open them. No system is
        perfectly safe. If something ever goes wrong with your information, we’ll tell you.
      </p>
    ),
  },
  {
    id: "browser",
    title: "On the web",
    body: (
      <p>
        This website doesn’t set cookies or count visitors. The page a friend’s link opens keeps a key in the browser, so
        they can find the looks they started. It works for one day.
      </p>
    ),
  },
  {
    id: "changes",
    title: "When this changes",
    body: (
      <p>
        We’ll change the date at the top. If it’s something important, such as a new company that gets your photos, we’ll
        tell you in the app or by email before it happens.
      </p>
    ),
  },
];

function Mail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium break-words text-ink underline underline-offset-4">
      {CONTACT_EMAIL}
    </a>
  );
}

function List({ children }: { children: ReactNode }) {
  return (
    <ul className="flex list-disc flex-col gap-2.5 pl-5 marker:text-quiet [&_b]:font-semibold [&_b]:text-ink">
      {children}
    </ul>
  );
}

export default function Privacy() {
  return (
    <main className="flex flex-col bg-white">
      <Header />
      <div className="flex flex-col items-center gap-5 px-5 pt-8 text-center lg:gap-[26px] lg:pt-[52px]">
        <h1 className="flex flex-col text-[44px] leading-[48px] font-medium tracking-[-0.04em] lg:text-[84px] lg:leading-[90px]">
          <span>Your closet</span>
          <span className="text-fade">is your business.</span>
        </h1>
        <p className="max-w-[560px] text-lg leading-[27px] text-quiet lg:text-[21px] lg:leading-[31px]">
          What Deckd keeps about you, who sees it, where it goes, and how to delete it.
        </p>
        <p className="text-[15px] leading-5 text-quiet">Privacy policy, {UPDATED}</p>
      </div>

      <ul className="mx-auto grid w-full max-w-[1120px] gap-2.5 px-5 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:px-0 lg:pt-[72px]">
        {SHORT.map(({ title, text, colour }) => (
          <li key={title} className={`flex flex-col gap-2 rounded-3xl p-6 ${colour}`}>
            <h2 className="text-[19px] leading-6 font-semibold tracking-[-0.01em]">{title}</h2>
            <p className="text-base leading-[23px] text-quiet-strong">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mx-auto flex w-full max-w-[1120px] gap-16 px-5 pt-14 pb-24 lg:px-0 lg:pt-24 lg:pb-[140px]">
        <nav aria-label="On this page" className="sticky top-10 hidden w-[240px] shrink-0 self-start lg:block">
          <ul className="flex flex-col gap-3 text-[15px] leading-5 text-quiet">
            {SECTIONS.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-ink">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-12 lg:gap-16">
          {SECTIONS.map(({ id, title, body }) => (
            <section
              key={id}
              id={id}
              className="flex max-w-[720px] scroll-mt-8 flex-col gap-4 text-[17px] leading-[27px] text-quiet-strong [&_h3]:pt-2 [&_h3]:font-semibold [&_h3]:text-ink"
            >
              <h2 className="text-[26px] leading-8 font-medium tracking-[-0.025em] text-ink lg:text-[32px] lg:leading-10">
                {title}
              </h2>
              {body}
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
