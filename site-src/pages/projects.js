import Seo from '@/components/Seo';
import AnimatedText from '@/components/AnimatedText';
import Reveal from '@/components/Reveal';
import { project, contact } from '@/data/resume';

export default function Projects() {
  return (
    <>
      <Seo title="Projects" />
      <div className="wrap page-top">
        <AnimatedText text={"What I\u2019m building with LLMs."} className="page-title" />
        <Reveal as="article" className="featured">
          <a className="shot" href={project.demo} target="_blank" rel="noopener">
            <img src={project.thumb} alt={`Demo video of ${project.name}`} width="480" height="360" loading="lazy" decoding="async" />
            <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
          </a>
          <div className="featured-text">
            <p className="tag">Featured project, {project.status.toLowerCase()}</p>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <p className="meta">{project.stack}</p>
            <div className="actions">
              <a className="btn" href={project.demo} target="_blank" rel="noopener">Watch the demo</a>
              <a className="text-link" href={contact.github} target="_blank" rel="noopener">More on GitHub</a>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
