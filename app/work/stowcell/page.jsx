import Link from "next/link";
import { Fragment } from "react";
import CopyButton from "@/app/components/helper/copy-button";
import VideoPlayer from "@/app/components/helper/video-player";
import Flow from "@/app/components/homepage/projects/flow";
import Section from "@/app/components/homepage/section";
import { personalData } from "@/utils/data/personal-data";
import { stowcell } from "@/utils/data/stowcell";
import { projectJsonLd, serializeJsonLd } from "@/utils/structured-data";

const title = "Stowcell: inventory and POS for shops with branches";
const description =
  "Stowcell is a multi-tenant inventory and point-of-sale SaaS for shops with a warehouse and several branches: stock across locations, transfers, a POS with customer credit, purchase orders and reports, tested with a million products. Live demo and video tour.";
const image = {
  url: stowcell.videos.overview.poster,
  width: 1920,
  height: 1080,
  alt: "Stowcell's dashboard, from the overview video",
};

export const metadata = {
  title,
  description,
  alternates: { canonical: stowcell.path },
  openGraph: { title, description, url: stowcell.path, siteName: personalData.name, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

// Both videos sit in the right-hand eight columns of the page grid.
const videoSizes = "(min-width: 1216px) 47rem, (min-width: 768px) 64vw, 100vw";

export default function StowcellPage() {
  const { demo, videos } = stowcell;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd(stowcell)) }} />

      <div className="wrap pb-16 pt-10 md:pb-24 md:pt-14">
        <Link href="/#work" className="mb-8 inline-block text-sm text-ink-2 transition-colors hover:text-ink">
          ← Selected work
        </Link>
        <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-8">
          <header className="md:col-span-4">
            <p className="flex items-center gap-2 text-sm text-ink-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Live · Full-stack SaaS
            </p>
            <h1 className="mt-3 text-3xl font-medium tracking-tight">{stowcell.name}</h1>
            <p className="mt-3 text-lg leading-snug">{stowcell.headline}</p>
            <p className="mt-4 text-[15px] text-ink-2">{stowcell.pitch}</p>
            <p className="mt-6 flex flex-wrap gap-3">
              <a href="#demo" className="btn btn-primary">
                Try the demo
              </a>
              <a href="#tour" className="btn btn-secondary">
                Watch the full tour
              </a>
            </p>
            <p className="mt-5 text-[13px] text-ink-3">
              Built and run by{" "}
              <a href={stowcell.builtBy.href} target="_blank" rel="noopener noreferrer" className="link">
                {stowcell.builtBy.name}
              </a>
              .
            </p>
          </header>
          <div className="md:col-span-8">
            <VideoPlayer video={videos.overview} sizes={videoSizes} priority />
          </div>
        </div>
      </div>

      <Section id="problem" title="The problem">
        <div className="max-w-[62ch] space-y-4 text-ink-2">
          {stowcell.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="features" title="What it does" description="Everything here is built and running in production.">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {stowcell.features.map((group) => (
            <div key={group.title}>
              <h3 className="font-medium">{group.title}</h3>
              <ul className="bullets mt-3 text-[15px] text-ink-2">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="architecture" title="How it's built" description="Made to stay fast and correct with a million products in one shop.">
        <dl className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {stowcell.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-b border-r border-line p-4">
              <dt className="mt-1 text-[13px] leading-snug text-ink-3">{stat.label}</dt>
              <dd className="order-first whitespace-nowrap text-xl font-medium tabular-nums tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <Flow steps={stowcell.flow} caption={stowcell.flowCaption} />
        </div>

        <dl className="mt-10 max-w-[62ch] space-y-6">
          {stowcell.architecture.map((item) => (
            <div key={item.title}>
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-1 text-[15px] text-ink-2">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="stack" title="Tech stack">
        <dl className="divide-y divide-line">
          {stowcell.stack.map((group) => (
            <div key={group.name} className="grid gap-x-6 gap-y-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr]">
              <dt className="text-[15px] font-medium">{group.name}</dt>
              <dd className="text-[15px] leading-relaxed text-ink-2">
                <ul className="dotted">
                  {group.items.map((item) => (
                    <Fragment key={item}>
                      <li>{item}</li>{" "}
                    </Fragment>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="demo" title="Try the demo" description="A public demo shop on the live app. No sign-up needed.">
        <div className="rounded-lg border border-line p-5 sm:p-6">
          <h3 className="text-lg font-medium">{demo.shop}</h3>
          <p className="mt-2 max-w-[62ch] text-[15px] text-ink-2">{demo.about}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[15px]">
              Every login uses the password{" "}
              <code className="select-all rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[14px]">{demo.password}</code>
            </p>
            <CopyButton value={demo.password} label="Copy password" />
          </div>

          <ul className="mt-5 divide-y divide-line border-y border-line">
            {demo.logins.map((login, index) => (
              <li key={login.email} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[8rem_1fr]">
                <p className="text-[15px] font-medium">
                  {login.role}
                  {login.where && <span className="block text-[13px] font-normal text-ink-3">{login.where}</span>}
                  {index === 0 && <span className="block text-[13px] font-normal text-accent">Start here</span>}
                </p>
                <div>
                  <p className="select-all font-mono text-[13px] text-ink">{login.email}</p>
                  <p className="mt-0.5 text-sm text-ink-2">{login.shows}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-[62ch] text-[13px] text-ink-3">{demo.notes}</p>
          <p className="mt-5">
            <a href={stowcell.loginUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Open the demo
            </a>
          </p>
        </div>
      </Section>

      <Section id="tour" title="Full product tour" description="Every page of the app, in six parts. Pick a part to jump to it.">
        <VideoPlayer video={videos.tour} sizes={videoSizes} />
      </Section>

      <Section id="links" title="Links">
        <dl className="divide-y divide-line border-y border-line text-[15px]">
          {stowcell.links.map((link) => (
            <div key={link.href} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[9rem_1fr]">
              <dt className="text-ink-3">{link.label}</dt>
              <dd className="min-w-0 break-words">
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                  {link.text}
                </a>
              </dd>
            </div>
          ))}
          <div className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[9rem_1fr]">
            <dt className="text-ink-3">Source code</dt>
            <dd>
              Private repository, available on request.{" "}
              <Link href="/#contact" className="link">
                Get in touch
              </Link>
            </dd>
          </div>
        </dl>
      </Section>
    </>
  );
}
