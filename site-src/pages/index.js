import Link from 'next/link';
import Seo from '@/components/Seo';
import AnimatedText from '@/components/AnimatedText';
import Stack3D from '@/components/Stack3D';
import HireMe from '@/components/HireMe';
import { contact, lede } from '@/data/resume';

export default function Home() {
  return (
    <>
      <Seo />
      <section className="hero wrap">
        <div className="hero-visual"><Stack3D /></div>
        <div className="hero-text">
          <p className="kicker">Aveepsit Chowdhury, senior full-stack engineer in Pune</p>
          <AnimatedText text="I build cloud platforms, and now the AI inside them." />
          <p className="lede">{lede}</p>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}`}>Email me</a>
            <Link className="text-link" href="/about/">See my experience</Link>
          </div>
        </div>
        <HireMe />
      </section>
    </>
  );
}
