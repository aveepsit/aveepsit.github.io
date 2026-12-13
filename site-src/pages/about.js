import Seo from '@/components/Seo';
import AnimatedText from '@/components/AnimatedText';
import Counter from '@/components/Counter';
import Timeline from '@/components/Timeline';
import SkillsMap from '@/components/SkillsMap';
import Reveal from '@/components/Reveal';
import { figures, roles, skills, certs, education } from '@/data/resume';

export default function About() {
  return (
    <>
      <Seo title="About" />
      <div className="wrap page-top">
        <AnimatedText text="Six years of shipping, one company, three roles." className="page-title" />
        <div className="about-grid">
          <Reveal className="bio">
            <h2 className="label">Biography</h2>
            <p>I&rsquo;m <strong>Aveepsit Chowdhury</strong>, a senior full-stack engineer at Tata Consultancy Services in Pune. I started there in October 2020 as a backend developer and moved up to full-stack, then senior full-stack.</p>
            <p>My work is enterprise platforms: React and Next.js on the front, Node.js and NestJS behind them, with Kafka, SQS, Redis and PostgreSQL underneath, on AWS and Azure.</p>
            <p>I&rsquo;m now adding LLM features with the OpenAI SDK, LangChain and CrewAI, and looking for a full-stack AI engineering role.</p>
          </Reveal>
          <div className="figures">
            {figures.map((f) => (
              <div key={f.label} className="figure">
                <Counter value={f.value} suffix={f.suffix} />
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="block">
          <AnimatedText as="h2" text="Skills" className="section-title" />
          <SkillsMap />
          <dl className="skill-rows">
            {skills.map(([k, v]) => (<Reveal key={k} className="skill-row"><dt>{k}</dt><dd>{v}</dd></Reveal>))}
          </dl>
        </section>

        <section className="block">
          <AnimatedText as="h2" text="Experience" className="section-title" />
          <p className="employer">Tata Consultancy Services, Pune</p>
          <Timeline items={roles} />
        </section>

        <section className="block">
          <AnimatedText as="h2" text="Education" className="section-title" />
          <Timeline items={[{ title: education.degree, when: education.when, where: education.school }]} />
        </section>

        <section className="block">
          <AnimatedText as="h2" text="Certifications" className="section-title" />
          <ul className="certs">
            {certs.map(([d, n]) => (<li key={n}><time>{d}</time><span>{n}</span></li>))}
          </ul>
        </section>
      </div>
    </>
  );
}
