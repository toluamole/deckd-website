import type { Metadata } from "next";
import Link from "next/link";
import { Document, List, Mail, type Section } from "../_components/document";

const INTRO = "What you can expect from Deckd, and what we expect from you.";

export const metadata: Metadata = { title: "Terms of use for Deckd", description: INTRO };

/* Everything here describes what the app and the API really do. When that changes, change this page and its date first. */
const UPDATED = "2 January 2027";

const SECTIONS: Section[] = [
  {
    id: "about",
    title: "What this is",
    body: (
      <p>
        These are the rules for using the Deckd app, its App Clip and Messages extension, the page a friend’s link opens,
        and this website. “We” means Deckd. By using Deckd you agree to them. If you don’t agree, please don’t use it. How
        we look after your information is in our <PrivacyLink />.
      </p>
    ),
  },
  {
    id: "who",
    title: "Who can use Deckd",
    body: (
      <p>
        You have to be 18 or over. If we find out that someone is younger, we delete their account.
      </p>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <List>
        <li>Use your own email, one you’ll keep. We send your sign-in codes there, and throwaway addresses don’t work.</li>
        <li>Never give a sign-in code to anyone. We’ll never ask you for one.</li>
        <li>One account each. Don’t make more to get around a limit or a block.</li>
        <li>If you think someone else got into your account, log out your other phones under Me, then Account, and write to us.</li>
      </List>
    ),
  },
  {
    id: "yours",
    title: "What’s yours stays yours",
    body: (
      <>
        <p>
          Your photos, looks, boards and words belong to you. You only let us do what Deckd needs to work: keep them, change
          them into the pictures you ask for, and show them to the people you choose.
        </p>
        <p>
          When you post in Discover, you let us show that post to everyone on Deckd, and you let them try the pieces in it on
          their own model. Delete the post and we stop showing it. Someone who already
          put a piece from it in their own closet keeps that copy, and looks you sent to friends stay with them.
        </p>
        <p>Only add what you’re allowed to: your own photos, or ones you have permission to use.</p>
      </>
    ),
  },
  {
    id: "not-allowed",
    title: "What isn’t allowed",
    body: (
      <>
        <p>
          We have no tolerance for harmful content or for people who abuse others. Don’t use Deckd to make, post or send:
        </p>
        <List>
          <li>photos of someone else, or of their body, without their permission</li>
          <li>photos of anyone under 18 to make a model</li>
          <li>nudity, or anything sexual</li>
          <li>hate, threats, bullying or harassment</li>
          <li>anything violent, illegal or dangerous</li>
          <li>scams, fakes sold as the real thing, or spam</li>
          <li>someone else’s work as your own, or a page that pretends to be someone else</li>
        </List>
        <p>
          Don’t try to break into Deckd, get around its limits, copy it in bulk or use it with a robot. And don’t use a
          closet someone shared with you for anything but styling them.
        </p>
      </>
    ),
  },
  {
    id: "report",
    title: "Reporting and blocking",
    body: (
      <>
        <p>
          Tap “More” on a post or a page to report it or to block the person. A post you report disappears for you at once.
          If you report or block a person, you don’t see each other in Discover any more. We never tell anyone who reported
          them.
        </p>
        <p>
          A look someone shared with a link has “Report this look” at the bottom of its page. You don’t need an account for
          that.
        </p>
        <p>
          The Deckd team looks at every report. We can take down a post or a shared look, stop someone’s page, stop them from
          sharing looks, or close their account. If you think we got it wrong, write to <Mail />.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "Pictures made by AI",
    body: (
      <>
        <p>
          Deckd’s pictures and ideas are made by AI, and it makes mistakes. A colour, a length or a fit can look different in
          real life, so don’t rely on a picture alone when you buy something.
        </p>
        <p>
          There is a limit to how many pictures you can make in a day and in a month. You can see what’s left under Me, then
          Account. We can change those limits.
        </p>
      </>
    ),
  },
  {
    id: "buying",
    title: "Buying and selling",
    body: (
      <>
        <p>
          Deckd isn’t a shop. When you tap a link to buy something, you leave Deckd and buy from that shop or person. They’re
          responsible for the price, the delivery, returns and whether it’s what they said. Our team checks posts with
          something for sale before they go up, but we can’t promise that a seller is honest. Agree on delivery before you
          send anyone money.
        </p>
        <p>
          If you sell, only offer what’s yours to sell, describe it honestly, keep the price and link right, and mark an ad
          as an ad.
        </p>
      </>
    ),
  },
  {
    id: "styling",
    title: "Styling each other",
    body: (
      <p>
        People who style you on Deckd don’t work for us, and what they suggest is their own taste. If you style someone, do
        what you said you would, and keep what you see in their closet to yourself.
      </p>
    ),
  },
  {
    id: "beta",
    title: "While Deckd is in beta",
    body: (
      <p>
        Deckd is new. Things will change, and some will break. It may be down for a while, and we may take a part of it away.
        Keep your own copy of any photo you can’t do without. Using Deckd is free for now. If something will cost money
        later, we’ll tell you first, and you’ll only pay if you say yes.
      </p>
    ),
  },
  {
    id: "leaving",
    title: "Leaving",
    body: (
      <p>
        You can delete your account whenever you like, under Me, then Account. We can limit or close an account that breaks
        these rules, or that puts other people or Deckd at risk. Write to <Mail /> if you want to know why, or if you think we got it wrong.
      </p>
    ),
  },
  {
    id: "responsibility",
    title: "What we’re responsible for",
    body: (
      <>
        <p>
          We work hard to keep Deckd safe and running, but we offer it as it is, without promising that it will always work or
          suit what you need. As far as the law allows, we aren’t responsible for what other people post, sell or suggest, or
          for losses we couldn’t have expected.
        </p>
        <p>Nothing here takes away rights that the law gives you, or our responsibility where the law doesn’t let us limit it.</p>
      </>
    ),
  },
  {
    id: "changes",
    title: "When this changes",
    body: (
      <p>
        We’ll change the date at the top. If it’s something important, we’ll tell you in the app or by email before it
        starts. If you keep using Deckd after that, the new terms count.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Write to us",
    body: (
      <p>
        Questions, or something wrong? Write to <Mail />.
      </p>
    ),
  },
];

function PrivacyLink() {
  return (
    <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
      privacy policy
    </Link>
  );
}

export default function Terms() {
  return (
    <Document
      title={["Good clothes,", "good company."]}
      intro={INTRO}
      label={`Terms of use, ${UPDATED}`}
      sections={SECTIONS}
    />
  );
}
