import Section from "../section";
import Flow from "./flow";

function Projects({ caseStudies, openSource }) {
  return (
    <Section id="work" title="Selected work" description="Recent builds, internal tools and scoping work.">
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
              <Flow steps={study.flow} caption={study.caption} />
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
                {study.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                    {link.label}
                  </a>
                ))}
              </p>
            )}
            {study.demo && (
              <div className="mt-6 max-w-md overflow-x-auto rounded-md border border-line px-4 py-3">
                <table className="w-full text-left font-mono text-[13px]">
                  <caption className="pb-2 text-left font-sans text-sm font-medium">
                    Demo logins
                    <span className="block text-[13px] font-normal text-ink-3">
                      Shared accounts. Please leave the passwords as they are.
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
