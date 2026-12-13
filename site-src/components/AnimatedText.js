// Headline that rises in word by word, as in the template. Pure CSS, so it plays on
// first paint without waiting for scripts, and stays still with reduced motion.
export default function AnimatedText({ text, as: Tag = 'h1', className = '' }) {
  const words = text.split(' ');
  return (
    <Tag className={`animated-text ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="word" aria-hidden="true" style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
