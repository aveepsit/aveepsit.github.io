import { contact } from '@/data/resume';

// The template's circular badge: text on a ring that turns slowly around an email button.
export default function HireMe() {
  return (
    <a className="hire" href={`mailto:${contact.email}`} aria-label="Email Aveepsit about a role">
      <svg viewBox="0 0 120 120" className="ring" aria-hidden="true">
        <defs><path id="ring-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text><textPath href="#ring-path" startOffset="0">Open to full-stack AI engineering roles {"\u00a0"}</textPath></text>
      </svg>
      <span className="hire-dot">Hire me</span>
    </a>
  );
}
