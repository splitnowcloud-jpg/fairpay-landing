import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-50">
      {/* Hero */}
      <section
        id="hero"
        className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 pb-14 text-center"
      >
        <div className="mb-8 flex items-center gap-3">
          <Image
            src="/fairpay-logo.png"
            alt="FairPay"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <span
            className="text-2xl font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            FairPay
          </span>
        </div>

        <h1
          className="mb-4 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl"
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
        >
          Split expenses. Collect payments. No friction.
        </h1>
        <p className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
          Create a group, set the amount, share one link. Anyone can pay — no
          app download required.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="https://apps.apple.com/us/app/fairpay-split-expenses/id6756900290"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-xl bg-white px-6 text-black transition hover:bg-zinc-200"
          >
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span className="text-sm font-medium">Download on the</span>
            <span className="text-lg font-semibold">App Store</span>
          </a>
          <a
            href="https://www.producthunt.com/posts/fairpay-2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-xl border border-zinc-600 bg-zinc-900/50 px-6 text-zinc-300 transition hover:border-[#da552f] hover:bg-zinc-800/80 hover:text-white"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M13.604 9.4h-3.405v1.2h3.405c.995 0 1.801.806 1.801 1.801 0 .995-.806 1.801-1.801 1.801h-3.405v1.2h3.405c1.656 0 3-1.344 3-3.001 0-1.656-1.344-3.001-3-3.001zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.803c1.656 0 3 1.344 3 3.001 0 1.656-1.344 3.001-3 3.001h-3.405v2.399z" />
            </svg>
            <span className="font-medium">View on Product Hunt</span>
          </a>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-zinc-800/80 bg-[#0d0d12] py-24"
      >
        <div className="mx-auto max-w-5xl px-6">
          <h2
            className="mb-4 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            How it works
          </h2>
          <p className="mx-auto mb-16 max-w-lg text-center text-zinc-400">
            Three steps to get paid — no hassle.
          </p>

          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7c3aed]/20 text-[#7c3aed]">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Create a group
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Set the total amount and add who&apos;s in. One tap.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7c3aed]/20 text-[#7c3aed]">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Share the link
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Send one link to the group. Works in any chat or email.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7c3aed]/20 text-[#7c3aed]">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Everyone pays
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Each person pays their share. You get the money. Done.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2
            className="mb-4 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Key features
          </h2>
          <p className="mx-auto mb-16 max-w-lg text-center text-zinc-400">
            Built for real life. No gimmicks.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-[#141419] p-6 transition hover:border-zinc-700">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c3aed]/20">
                <svg
                  className="h-5 w-5 text-[#7c3aed]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-white">
                No app for guests
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Pay via the link in any browser. No sign-up, no install.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#141419] p-6 transition hover:border-zinc-700">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c3aed]/20">
                <svg
                  className="h-5 w-5 text-[#7c3aed]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-white">
                Apple Pay supported
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                One-tap checkout on iPhone. Fast and secure.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#141419] p-6 transition hover:border-zinc-700">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c3aed]/20">
                <svg
                  className="h-5 w-5 text-[#7c3aed]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-white">
                Fees shown upfront
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                No surprises. See exactly what you pay before you confirm.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#141419] p-6 transition hover:border-zinc-700">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#7c3aed]/20">
                <svg
                  className="h-5 w-5 text-[#7c3aed]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-white">
                Real payments via Stripe
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Money goes to your account. Powered by Stripe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} FairPay Technologies LLC
          </p>
        </div>
      </footer>
    </div>
  );
}
