"use client";

export function WaitlistForm() {
  return (
    <form
      // TODO: send the email to the waitlist backend once one exists.
      onSubmit={(event) => event.preventDefault()}
      className="flex h-[68px] w-full max-w-[480px] items-center rounded-[34px] border-[1.5px] border-ink bg-white pr-1.5 pl-[26px]"
    >
      <label htmlFor="waitlist-email" className="sr-only">
        Your email
      </label>
      <input
        id="waitlist-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email"
        className="min-w-0 flex-1 bg-transparent text-[17px] leading-6 text-ink outline-none placeholder:text-quiet"
      />
      <button
        type="submit"
        className="flex h-14 shrink-0 cursor-pointer items-center justify-center rounded-[28px] bg-ink px-7 text-[17px] leading-[22px] font-semibold text-white"
      >
        Join the waitlist
      </button>
    </form>
  );
}
