import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Folder, Mail, Menu, Monitor, Rocket } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { technologies } from '../data/technologies';
import { services } from '../data/services';
import { navigation } from '../data/navigation';
import { TechWindow } from '../components/overlays/TechWindow';
import { ProjectWindow } from '../components/overlays/ProjectWindow';
import { WorkWindow } from '../components/overlays/WorkWindow';
import { SectionWindow } from '../components/overlays/SectionWindow';
import { TechIcon } from '../features/tech-stack/TechIcon';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [workCategory, setWorkCategory] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedTech, setSelectedTech] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const techProjects = useMemo(() => selectedTech ? projects.filter((project) => project.technologies.includes(selectedTech.id)) : [], [selectedTech]);

  const closeAll = () => {
    setActiveSection('home');
    setWorkCategory(null);
    setSelectedProject(null);
    setSelectedTech(null);
  };

  const openSection = (id) => {
    setActiveSection(id);
    setWorkCategory(null);
    setSelectedProject(null);
    setSelectedTech(null);
    setMobileMenuOpen(false);
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openProject = (project) => {
    setSelectedProject(project);
    setSelectedTech(null);
  };

  return (
    <main className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => openSection('home')} aria-label="Nandika.exe home">
          <span className="brand-mark">&lt;/&gt;</span><span>Nandika.exe</span><i />
        </button>
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation"><Menu size={21} /></button>
        <nav className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <button key={item.id} className={activeSection === item.id ? 'nav-link active' : 'nav-link'} onClick={() => openSection(item.id)}>{item.label}</button>
          ))}
          <button className="nav-cta" onClick={() => openSection('contact')}><Rocket size={16} /> Let's Build <ArrowUpRight size={15} /></button>
        </nav>
      </header>

      <section className="hero" id="workspace" aria-label="Nandika's digital workspace">
        <div className="hero-scene" />
        <div className="scene-vignette" />
        <div className="monitor-ui">
          <div className="monitor-topline"><span className="traffic red" /><span className="traffic yellow" /><span className="traffic green" /><span className="system-status">› {profile.brand} — System Online</span></div>
          <div className="monitor-content">
            <div className="welcome-copy">
              <p className="eyebrow">{profile.welcome}</p>
              <h1>Welcome to<br /><span>{profile.brand}</span></h1>
              <p className="hero-description">{profile.intro}</p>
              <div className="value-pills"><span>◇ Build</span><span>▥ Scale</span><span>ϟ Automate</span><span>✧ Innovate</span></div>
              <button className="explore-cta" onClick={() => openSection('my-work')}><span>▶</span> {profile.prompt} <ArrowRight size={16} /></button>
            </div>
            <button className="my-work-folder" onClick={() => setWorkCategory('all')}>
              <span className="folder-visual"><Folder size={58} strokeWidth={1.4} /><Code2 className="folder-code" size={25} /></span>
              <strong>My Work</strong>
              <small>Explore my client and<br />personal projects</small>
              <span className="folder-arrow"><ArrowRight size={17} /></span>
            </button>
          </div>
        </div>
        <div className="hero-hint"><span className="mouse-icon" />Scroll to discover<ArrowDown size={15} /></div>
      </section>

      <section className="tech-dock" aria-label="Interactive technology stack">
        <div className="dock-label"><span>MY TOOLKIT</span><small>Click a 3D icon to explore related work</small></div>
        <div className="tech-row">
          {technologies.map((tech, index) => <TechIcon key={tech.id} tech={tech} index={index} onClick={() => setSelectedTech(tech)} />)}
        </div>
      </section>

      <section className="proof-strip" aria-label="Professional highlights">
        <div><Code2 /><strong>4+ years</strong><small>Engineering experience</small></div>
        <div><Monitor /><strong>End-to-end</strong><small>Product development</small></div>
        <div><BriefcaseBusiness /><strong>Client & freelance</strong><small>Collaboration</small></div>
        <div><Rocket /><strong>Ideas to production</strong><small>Practical digital solutions</small></div>
      </section>

      <section className="below-fold" aria-label="Explore the portfolio">
        <div className="section-intro"><span className="eyebrow">BEYOND THE WORKSPACE</span><h2>Good things happen when<br /><em>curiosity meets engineering.</em></h2><p>Choose a destination and explore at your own pace.</p></div>
        <div className="quick-cards">
          <button className="quick-card" onClick={() => openSection('about')}><span className="quick-icon">◉</span><b>About me</b><small>The person behind the products</small><ArrowUpRight /></button>
          <button className="quick-card" onClick={() => setWorkCategory('all')}><span className="quick-icon"><Folder /></span><b>My work</b><small>Client and personal projects</small><ArrowUpRight /></button>
          <button className="quick-card" onClick={() => openSection('services')}><span className="quick-icon"><Rocket /></span><b>Services</b><small>Let's turn your idea into a product</small><ArrowUpRight /></button>
          <button className="quick-card" onClick={() => openSection('contact')}><span className="quick-icon"><Mail /></span><b>Contact</b><small>Have something in mind?</small><ArrowUpRight /></button>
        </div>
      </section>

      <footer className="footer"><span>© {new Date().getFullYear()} Nandika Singh</span><span>Designed with curiosity. Built with code.</span><button onClick={() => openSection('contact')}>Let's talk <ArrowUpRight size={14} /></button></footer>

      {(workCategory || activeSection === 'my-work') && !selectedProject && !selectedTech && <WorkWindow projects={projects} category={workCategory || 'all'} onCategoryChange={setWorkCategory} onClose={closeAll} onProjectClick={openProject} />}
      {selectedTech && <TechWindow tech={selectedTech} projects={techProjects} onClose={() => setSelectedTech(null)} onProjectClick={openProject} />}
      {selectedProject && <ProjectWindow project={selectedProject} onClose={() => setSelectedProject(null)} />}
      {activeSection !== 'home' && activeSection !== 'my-work' && !workCategory && !selectedTech && !selectedProject && <SectionWindow section={activeSection} services={services} onClose={closeAll} onNavigate={openSection} />}
    </main>
  );
}
