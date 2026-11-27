import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import { technologies } from '../../data/technologies';

export function ProjectWindow({ project, onClose }) {
  const tags = project.technologies.map((id) => technologies.find((tech) => tech.id === id)?.name || id);
  return (
    <WindowFrame title="Project overview" subtitle={project.domain} onClose={onClose}>
      <div className="project-detail"><div className="project-detail-type">{project.category === 'client' ? 'CLIENT PROJECT' : 'PERSONAL PROJECT'}</div><h3>{project.title}</h3><p className="project-lead">{project.summary}</p>
        <div className="detail-block"><span className="eyebrow">OVERVIEW</span><p>{project.contribution}</p></div>
        <div className="detail-block"><span className="eyebrow">MY CONTRIBUTION</span><p>{project.contribution}</p></div>
        <div className="detail-block"><span className="eyebrow">TECHNOLOGIES</span><div className="project-tags detail-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        {project.confidential && <div className="confidential-note"><ShieldCheck size={17} /> Client project details are intentionally high-level to respect confidentiality.</div>}
        {!project.confidential && <div className="personal-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={14} /></a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>}</div>}
        <button className="text-back" onClick={onClose}><ArrowLeft size={15} /> Back to My Work</button>
      </div>
    </WindowFrame>
  );
}
