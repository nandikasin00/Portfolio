import { ArrowUpRight, Code2, Mail, Rocket, UserRound } from 'lucide-react';
import { profile } from '../../data/profile';
import { WindowFrame } from './WindowFrame';

export function SectionWindow({ section, services, onClose, onNavigate }) {
  const content = {
    about: { title: 'A little about me', icon: UserRound, lead: 'Engineer by profession. Curious by nature.', body: 'I enjoy building useful software, solving practical problems and turning complex requirements into clear, reliable experiences.', points: ['Full-stack product development', 'Backend systems and API design', 'Collaborative engineering and mentoring'] },
    services: { title: 'Have an idea? Let’s build it.', icon: Rocket, lead: 'You bring the idea. I’ll help with the technology.', body: 'Whether you are a founder, a small business or an individual with an idea, we can shape it into a practical digital product.', points: services.map((service) => `${service.title} — ${service.description}`) },
    'tech-stack': { title: 'Tools I work with', icon: Code2, lead: 'A practical toolkit for building digital products.', body: 'Explore the glowing technology objects on the desk to see how each tool connects to relevant work.', points: ['Frontend and user interfaces', 'Backend services and APIs', 'Databases, cloud and DevOps'] },
    contact: { title: 'Let’s build something.', icon: Mail, lead: 'Have a project, opportunity or interesting problem?', body: 'Tell me a little about what you have in mind. I’d love to hear about it.', points: [profile.email, 'LinkedIn profile', 'GitHub profile'] },
  }[section];
  const Icon = content.icon;
  return (
    <WindowFrame title={section.replace('-', ' ')} subtitle="Nandika.exe / Explore" onClose={onClose}>
      <div className="simple-section"><span className="simple-section-icon"><Icon size={28} /></span><h3>{content.title}</h3><p className="project-lead">{content.lead}</p><p>{content.body}</p><div className="simple-points">{content.points.map((point) => <div key={point}><span>✦</span>{point}</div>)}</div>
        {section === 'contact' && <div className="contact-actions"><a href={`mailto:${profile.email}`}><Mail size={16} /> Email me <ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div>}
        {section === 'services' && <button className="primary-action" onClick={() => onNavigate('contact')}>Tell me about your idea <ArrowUpRight size={15} /></button>}
      </div>
    </WindowFrame>
  );
}
