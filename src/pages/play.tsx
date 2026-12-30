import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { Button } from "@/components/ui/button";
import ConnectFlag from "@/components/ui/connectFlag";
import { Ladder } from "@/components/ui/ladder";
import PageHero from "@/components/ui/pageHero";
import { DOWNLOAD, REGISTER } from "@/lib/server";

const faq = [
  {
    q: "Do I need a switcher or a patched client?",
    a: "No. Our own client connects by itself, and osu! stable only needs the -devserver flag on its shortcut.",
  },
  {
    q: "Can I play with the official osu!(lazer)?",
    a: "No, it can't connect to Datenshi. Use our client or osu! stable.",
  },
  {
    q: "I get \"Bancho authentication failed\", but my password is correct.",
    a: "Make sure your email is verified and Caps Lock is off. On osu! stable, also launch osu! from the shortcut with the flag, then type your username and password and click the login button.",
  },
  {
    q: "Can I download beatmaps in game?",
    a: "Yes, in both clients, and osu!direct is free on Datenshi. Some beatmaps may be unavailable from the download mirror.",
  },
  {
    q: "I can't download maps while in multiplayer.",
    a: "On osu! stable, turn off \"Automatically start osu!direct downloads\" in the options and try again.",
  },
];

const code = "whitespace-nowrap";
const steps = "mt-4 list-decimal space-y-2 pl-5 text-primary-50/80 marker:text-primary-50/60";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="relative md:pl-20">
      <span className="grid size-10 place-items-center rounded-full border-2 border-halo bg-background text-lg font-extrabold text-halo md:absolute md:left-0 md:top-0">
        {n}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight md:mt-0 md:text-[40px]">{title}</h2>
      {children}
    </li>
  );
}

export default function Play() {
  return (
    <main>
      <PageHero title="How to Play" subtitle="Join the Datenshi osu! private server in a few minutes." art="yohane">
        <Button asChild size="lg">
          <a href={REGISTER}>Create an account</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={DOWNLOAD}>
            <MdOutlineFileDownload size={22} />
            Download the client
          </a>
        </Button>
      </PageHero>

      <div className="relative mx-auto max-w-[1360px] px-6 py-16 md:px-14 md:py-24">
        <Ladder>
          <ol className="flex flex-col gap-16 md:gap-24">
            <Step n={1} title="Create your account">
              <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
                <a href={REGISTER} className="font-semibold text-primary-200 hover:underline">
                  Register on osu.datenshi.pw
                </a>{" "}
                and click the link in the email we send you. You need a verified account before you can log in to the game.
                Datenshi accounts are separate from your official osu! account.
              </p>
            </Step>

            <Step n={2} title="Pick your client">
              <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
                Your account, leaderboards and pp are the same in both, so you can also use both.
              </p>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <section id="client" className="flex scroll-mt-24 flex-col items-start rounded-2xl border border-white/15 bg-card/85 p-6 md:p-8">
                  <h3 className="text-2xl font-extrabold">Datenshi client</h3>
                  <p className="mt-1 text-primary-50/70">Windows 10 or newer and Linux, 64-bit</p>
                  <ol className={steps}>
                    <li>Download our client and open the file.</li>
                    <li>
                      Windows warns you because the installer is not signed. Click <b>More info</b>, then <b>Run anyway</b>. On
                      Linux, allow the file to run first.
                    </li>
                    <li>If you have osu! already, bring over your beatmaps, skins, scores and settings with one click.</li>
                  </ol>
                  <Image
                    src="/static/images/home/first-start.webp"
                    alt="First start of the client. It found osu! and offers to bring over beatmaps, skins, scores, collections and settings"
                    width={1054}
                    height={644}
                    unoptimized
                    className="mt-6 w-full rounded-xl border border-white/10"
                  />
                  <Button asChild size="lg" className="mt-6">
                    <a href={DOWNLOAD}>
                      <MdOutlineFileDownload size={22} />
                      Download the client
                    </a>
                  </Button>
                </section>

                <section id="stable" className="flex scroll-mt-24 flex-col rounded-2xl border border-white/15 bg-card/85 p-6 md:p-8">
                  <h3 className="text-2xl font-extrabold">osu! stable</h3>
                  <p className="mt-1 text-primary-50/70">With the osu! you already have</p>
                  <ol className={steps}>
                    <li>
                      Create a shortcut to your <code className={code}>osu!.exe</code>.
                    </li>
                    <li>
                      Right-click the shortcut and open <b>Properties</b>.
                    </li>
                    <li>
                      Add the marked part at the end of the <b>Target</b> box, after a space. Press <b>Apply</b>.
                    </li>
                  </ol>
                  <div className="mt-6">
                    <ConnectFlag />
                  </div>
                  <h4 className="mt-8 font-bold">Watch how it is done</h4>
                  <iframe
                    title="How to connect osu! stable to Datenshi"
                    src="https://www.youtube.com/embed/kpDWFVDY538"
                    loading="lazy"
                    allowFullScreen
                    className="mt-3 aspect-video w-full rounded-xl border border-white/10"
                  />
                </section>
              </div>
            </Step>

            <Step n={3} title="Log in and play">
              <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
                Open the client, or osu! from your new shortcut, and log in with your Datenshi account. To play on the official
                server, open osu! the normal way.
              </p>
            </Step>
          </ol>
        </Ladder>
      </div>

      <section className="bg-gradient-to-b from-transparent to-background">
        <div className="mx-auto grid max-w-[1360px] gap-x-12 gap-y-8 px-6 py-16 md:px-14 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight md:text-[40px]">Something not working?</h2>
            <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
              These come up the most. For anything else,{" "}
              <Link href="/discord" className="font-semibold text-primary-200 hover:underline">
                ask on Discord
              </Link>
              .
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-primary-200">
              <a href="https://osu.datenshi.pw/doc/rules" className="hover:underline">
                Server rules
              </a>
              <a href="https://datenshicommunity.github.io/pp.html" className="hover:underline">
                How pp works
              </a>
            </p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold hover:text-primary-200 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="relative size-4 shrink-0 text-primary-200">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-prose pb-6 text-primary-50/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
