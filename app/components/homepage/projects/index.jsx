import Image from "next/image";
import Link from "next/link";
import VideoPlayer from "../../helper/video-player";
import Section from "../section";
import Flow from "./flow";

function Projects({ caseStudies, demoSites, openSource }) {
  return (
    <Section id="work" title="Selected work" description="Recent builds, demo websites, internal tools and scoping work.">
      <div className="divide-y divide-line">
        {caseStudies.map((study) => (
          <article key={study.id} aria-labelledby={`${study.id}-title`} className="py-12 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 id={`${study.id}-title`} className="text-xl font-medium tracking-tight">
                {study.name}
              </h3>
              <p className="flex items-center gap-2 text-sm text-ink-3">
                {study.active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
                {study.kind}
              </p>
            </div>
            <p className="mt-3 max-w-[62ch] text-ink-2">{study.summary}</p>

            <div className="mt-7">
              {study.video ? (
                <VideoPlayer video={study.video} sizes="(min-width: 1216px) 47rem, (min-width: 768px) 64vw, 100vw" />
              ) : (
                <Flow steps={study.flow} caption={study.caption} />
              )}
            </div>

            {study.points && (
              <ul className="bullets mt-7 max-w-[62ch] text-[15px] text-ink-2">
                {study.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <p className="mt-6 font-mono text-[13px] text-ink-3">{study.stack.join(" · ")}</p>
            {study.links && (
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {study.links.map((link) =>
                  link.href.startsWith("/") ? (
                    <Link key={link.href} href={link.href} className="link">
                      {link.label}
                    </Link>
                  ) : (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                      {link.label}
                    </a>
                  )
                )}
              </p>
            )}
            {study.demo && (
              <div className="mt-6 max-w-md overflow-x-auto rounded-md border border-line px-4 py-3">
                <table className="w-full text-left font-mono text-[13px]">
                  <caption className="pb-2 text-left font-sans text-sm font-medium">
                    {study.demo.length > 1 ? "Demo logins" : "Demo login"}
                    <span className="block text-[13px] font-normal text-ink-3">
                      {study.demoNote ?? "Shared accounts. Please leave the passwords as they are."}
                    </span>
                  </caption>
                  <tbody>
                    {study.demo.map((login) => (
                      <tr key={login.email}>
                        <th scope="row" className="py-0.5 pr-4 font-sans font-normal text-ink-3">
                          {login.role}
                        </th>
                        <td className="select-all py-0.5 pr-4 text-ink-2">{login.email}</td>
                        <td className="select-all py-0.5 text-ink-2">{login.password}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>
        ))}

        <div className="py-12">
          <h3 className="text-lg font-medium">Demo websites</h3>
          <p className="mt-1 max-w-[62ch] text-[15px] text-ink-2">
            Sites for made-up local businesses, built to show trade owners what a fast, modern website looks like. The
            names, reviews and phone numbers on them are placeholders.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {demoSites.map((site) => (
              <li key={site.id}>
                {/* The image repeats the "Live site" link, so it stays out of the tab order. */}
                <a href={site.links[0].href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  <Image
                    src={site.image}
                    alt=""
                    width={1200}
                    height={630}
                    sizes="(min-width: 768px) 20rem, (min-width: 640px) 45vw, 100vw"
                    className="h-auto w-full rounded-md border border-line bg-line"
                  />
                </a>
                <h4 className="mt-4 font-medium">{site.name}</h4>
                <p className="text-sm text-ink-3">{site.business}</p>
                <p className="mt-3 text-[15px] text-ink-2">{site.summary}</p>
                <p className="mt-4 text-sm text-ink-2">{site.score}</p>
                <p className="mt-2 font-mono text-[13px] text-ink-3">
                  {/* Non-breaking spaces keep names like "Tailwind CSS v4" on one line. */}
                  {site.stack.map((tech) => tech.replace(/ /g, " ")).join(" · ")}
                </p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {site.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                      {link.label}
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-12">
          <h3 className="text-lg font-medium">Open source</h3>
          <p className="mt-1 text-[15px] text-ink-2">Starters and small apps on GitHub.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {openSource.map((project) => (
              <li key={project.name} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[13rem_1fr_auto]">
                <p className="font-medium">{project.name}</p>
                <p className="text-[15px] text-ink-2">{project.description}</p>
                <p className="flex gap-4 text-sm">
                  <a href={project.code} target="_blank" rel="noopener noreferrer" className="link">
                    Code
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link">
                      Demo
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export default Projects;
