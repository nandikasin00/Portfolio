import { ArrowUpRight, Code2 } from 'lucide-react';
import { WindowFrame } from './WindowFrame';

export function TechWindow({ tech, projects, onClose, onProjectClick }) {
  return (
    <WindowFrame title={`${tech.name} / In action`} subtitle={`Explore the work associated with ${tech.name}.`} onClose={onClose}>
      <div className="tech-detail-hero"><span className="tech-detail-cube" style={{ '--tech-color': tech.color }}>{tech.mark}</span><div><span className="eyebrow">{tech.category}</span><h3>{tech.name}</h3><p>Selected projects and practical experience using this technology.</p></div></div>
      <h3 className="subheading">Related projects <span>{projects.length}</span></h3>
      <div className="related-list">
        {projects.length ? projects.map((project) => <button className="related-project" key={project.id} onClick={() => onProjectClick(project)}><span><Code2 size={17} /></span><div><b>{project.title}</b><small>{project.domain}</small></div><ArrowUpRight size={17} /></button>) : <p className="empty-state">No project has been linked to this technology yet. Add the relationship in <code>src/data/projects.js</code>.</p>}
      </div>
    </WindowFrame>
  );
}
