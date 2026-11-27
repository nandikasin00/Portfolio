import { ArrowUpRight, BriefcaseBusiness, Code2, Folder, X } from 'lucide-react';
import { useState } from 'react';
import { WindowFrame } from './WindowFrame';

export function WorkWindow({ projects, category, onCategoryChange, onClose, onProjectClick }) {
  const [tab, setTab] = useState(category === 'client' || category === 'personal' ? category : 'client');
  const visible = projects.filter((project) => project.category === tab);
  const changeTab = (next) => { setTab(next); onCategoryChange(next); };

  return (
    <WindowFrame title="My Work" subtitle="A selection of things I've helped build and ideas I've brought to life." onClose={onClose} wide>
      <div className="work-tabs">
        <button className={tab === 'client' ? 'work-tab selected' : 'work-tab'} onClick={() => changeTab('client')}><BriefcaseBusiness size={17} /> Client projects <span>{projects.filter((p) => p.category === 'client').length}</span></button>
        <button className={tab === 'personal' ? 'work-tab selected' : 'work-tab'} onClick={() => changeTab('personal')}><Code2 size={17} /> Personal projects <span>{projects.filter((p) => p.category === 'personal').length}</span></button>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <button className="project-card" key={project.id} onClick={() => onProjectClick(project)}>
            <div className="project-card-top"><span className="project-folder"><Folder size={21} /></span><span className="project-category">{project.domain}</span><ArrowUpRight size={17} /></div>
            <h3>{project.title}</h3><p>{project.summary}</p>
            <div className="project-tags">{project.technologies.slice(0, 4).map((id) => <span key={id}>{id}</span>)}</div>
            <small className="project-open">Open overview <ArrowUpRight size={13} /></small>
          </button>
        ))}
      </div>
      {tab === 'client' && <p className="privacy-note">Client work is presented through written overviews only. No confidential screenshots, client assets or proprietary implementation details are displayed.</p>}
      {tab === 'personal' && <p className="privacy-note">Personal project images, live demos and source links can be added as each project is ready.</p>}
    </WindowFrame>
  );
}
