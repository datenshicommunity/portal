import React from "react";
import Link from "next/link";
import PageHero from "@/components/ui/pageHero";
import { Button } from "@/components/ui/button";

const REGISTER_URL = "https://osu.datenshi.pw/register";
const DOWNLOAD_URL = "https://osu.datenshi.pw/download";

const steps = [
  {
    title: "Create your account",
    body: (
      <>
        <a href={REGISTER_URL} className="underline">Register on osu.datenshi.pw</a> and verify your email address.
        You need a verified account before you can log in from the game. Datenshi accounts are separate from your
        official osu! account.
      </>
    ),
  },
  {
    title: "Pick your client",
    body: (
      <>
        <p>Your account, leaderboards and pp are the same in both, so you can also use both.</p>
        <h3 className="mt-5 font-bold text-white">Datenshi client</h3>
        <p>
          <a href={DOWNLOAD_URL} className="underline">Download our client</a> and install it. It runs on Windows 10 or
          newer and Linux, 64-bit. If you have osu! already, it can bring over your beatmaps, skins, scores and
          settings.
        </p>
        <h3 className="mt-5 font-bold text-white">osu! stable</h3>
        <p>
          Create a shortcut to your <code>osu!.exe</code>. Right-click it, open <b>Properties</b>, and add{" "}
          <code className="whitespace-nowrap">-devserver datenshi.pw</code> at the end of the <b>Target</b> box, after a space. Press <b>Apply</b>.
        </p>
      </>
    ),
  },
  {
    title: "Log in and play",
    body: (
      <>
        Open the client, or osu! from that shortcut, and log in with your Datenshi account. To play on the official
        server, open osu! the normal way.
      </>
    ),
  },
];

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

export default function Play() {
  return (
    <main>
      <PageHero title="How to Play" subtitle="Join the Datenshi osu! private server in a few minutes.">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg">
            <a href={REGISTER_URL}>Create an account</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={DOWNLOAD_URL}>Download the client</a>
          </Button>
        </div>
      </PageHero>

      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-16">
      <ol className="flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 bg-card rounded-2xl p-6">
            <span className="grid place-items-center shrink-0 size-10 rounded-full bg-primary-500 font-bold">{i + 1}</span>
            <div className="min-w-0">
              <h2 className="text-b1 font-bold leading-10">{step.title}</h2>
              <div className="text-b2 text-primary-50/80">{step.body}</div>
            </div>
          </li>
        ))}
      </ol>

      <section className="my-16">
        <h2 className="text-h3 font-bold mb-6 text-center">Video guide for osu! stable</h2>
        <iframe
          title="How to connect to Datenshi"
          src="https://www.youtube.com/embed/kpDWFVDY538"
          loading="lazy"
          allowFullScreen
          className="w-full aspect-video rounded-2xl"
        />
      </section>

      <section className="my-16">
        <h2 className="text-h3 font-bold mb-6 text-center">FAQ</h2>
        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <details key={item.q} className="bg-card rounded-2xl p-5">
              <summary className="font-bold cursor-pointer">{item.q}</summary>
              <p className="text-b2 mt-3">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="my-16 text-center text-b2 flex flex-wrap justify-center gap-6 underline">
        <a href="https://osu.datenshi.pw/doc/rules">Server rules</a>
        <a href="https://datenshicommunity.github.io/pp.html">How PP works</a>
        <Link href="/discord">Ask for help on Discord</Link>
      </section>
      </div>
    </main>
  );
}
