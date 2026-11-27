export function TechIcon({ tech, index, onClick }) {
  return (
    <button className="tech-object" style={{ '--tech-color': tech.color, '--float-delay': `${index * -0.22}s` }} onClick={onClick} aria-label={`Explore ${tech.name} projects`} title={`Explore ${tech.name}`}>
      <span className="tech-cube"><span className="tech-mark">{tech.mark}</span></span>
      <span className="tech-name">{tech.name}</span>
    </button>
  );
}
