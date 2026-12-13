import { contact } from '@/data/resume';

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>Aveepsit Chowdhury, Pune</span>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
    </footer>
  );
}
