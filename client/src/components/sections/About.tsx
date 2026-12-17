import SectionIntro from "@/components/SectionIntro";
import { experiences, profile } from "@/data/site";

const current = experiences[0];

const facts = [
  { label: "Now", value: `${current.title} at ${current.company}` },
  { label: "Location", value: profile.location },
  { label: "Education", value: "MS in Computer Science, NYU" },
  { label: "Before", value: "BE in Electronics and Communication, RVCE" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <figure>
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={profile.photo}
                alt="Raghav Rawat"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              New York City
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <SectionIntro index="01 · About" title="I build LLM systems." />
          <div className="max-w-xl space-y-4 text-lg leading-relaxed">
            <p>
              I build LLM systems that run in production. Right now I work
              on phishing detection at AegisAI. Before that, I worked on LLM
              infrastructure at MARV Capital and claims modeling at ZS.
            </p>
            <p>
              I have an MS in Computer Science from NYU, earned on a merit
              scholarship. My BE is from R.V. College of Engineering, where I
              won a research award.
            </p>
          </div>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
