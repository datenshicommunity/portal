import React from "react";
import Link from "next/link";
import PageHero from "@/components/ui/pageHero";
import { Button } from "@/components/ui/button";

const REGISTER_URL = "https://osu.datenshi.pw/register";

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
    title: "Make a shortcut to osu!",
    body: (
      <>
        Create a shortcut to your existing <code>osu!.exe</code>. No separate client is needed.
      </>
    ),
  },
  {
    title: "Add the server flag",
    body: (
      <>
        Right-click the shortcut, open <b>Properties</b>, and add <code>-devserver datenshi.pw</code> at the end of the{" "}
        <b>Target</b> box, after a space. Press <b>Apply</b>.
      </>
    ),
  },
  {
    title: "Launch and play",
    body: (
      <>
        Open osu! with that shortcut and log in with your Datenshi account. To go back to the official server, open
        osu! the normal way.
      </>
    ),
  },
];

const faq = [
  {
    q: "Do I need a switcher or a patched client?",
    a: "No. The -devserver flag on your shortcut is all you need.",
  },
  {
    q: "I get \"Bancho authentication failed\", but my password is correct.",
    a: "Make sure you launched osu! from the shortcut with the flag, your email is verified and Caps Lock is off. Then type your username and password and click the login button.",
  },
  {
    q: "Can I download beatmaps in game?",
    a: "Yes, osu!direct is free on Datenshi. Some beatmaps may be unavailable from the download mirror.",
  },
  {
    q: "I can't download maps while in multiplayer.",
    a: "Turn off \"Automatically start osu!direct downloads\" in the options and try again.",
  },
];

export default function Play() {
  return (
    <main>
      <PageHero title="How to Play" subtitle="Join the Datenshi osu! private server in a few minutes.">
        <Button asChild size="lg">
          <a href={REGISTER_URL}>Create an account</a>
        </Button>
      </PageHero>

      <div className="max-w-3xl mx-auto px-6 md:px-8 pb-16">
      <ol className="flex flex-col gap-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 bg-card rounded-2xl p-6">
            <span className="grid place-items-center shrink-0 size-10 rounded-full bg-primary-500 font-bold">{i + 1}</span>
            <div className="min-w-0">
              <h2 className="text-b1 font-bold leading-10">{step.title}</h2>
              <p className="text-b2 text-primary-50/80">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="my-16">
        <h2 className="text-h3 font-bold mb-6 text-center">Video guide</h2>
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
