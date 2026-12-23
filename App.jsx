import React, { useEffect, useRef, useState } from 'react';
import { profile } from '../javascript/profile.js';
import portrait from '../assets/abdelrhman-portrait.jpg';

const pages = ['Home', 'About Me', 'Projects', 'Skills', 'Contact'];
const pageHash = page => '#' + page.toLowerCase().replaceAll(' ', '-');
const getPage = () => pages.find(page => pageHash(page) === window.location.hash) || 'Home';

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [page]);
  return <header className="header">
    <div className="shell header-inner">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">&lt;/&gt;</span><span>{profile.name}</span><i>.</i>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
      <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {pages.map(item => <a key={item} href={pageHash(item)} className={page === item ? 'active' : ''} aria-current={page === item ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
    </div>
  </header>;
}

function PageArt({ type }) {
  const drawings = {
    home: <><rect x="5" y="5" width="30" height="25" rx="4"/><path d="M5 12h30M10 8.5h.1m4 0h.1m-3 10 4 3-4 3m9 0h6"/></>,
    about: <><circle cx="20" cy="12" r="6"/><path d="M8 31c0-7 5-11 12-11s12 4 12 11z"/><path d="m28 6 3-3 3 3"/></>,
    projects: <><path d="M4 11a4 4 0 0 1 4-4h8l4 4h12a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="m13 20 4 3-4 3m9 0h5"/></>,
    skills: <><path d="m20 4 16 8-16 8L4 12zM5 19l15 8 15-8M5 25l15 8 15-8"/></>,
    contact: <><path d="m4 17 32-12-10 28-7-10-9 4 3-8zM13 19 36 5 19 23"/></>
  };
  return <span className="page-art" aria-hidden="true"><svg viewBox="0 0 40 38" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{drawings[type]}</svg><span className="art-glint">✦</span></span>;
}

function Home() {
  return <section className="hero" id="home">
    <div className="shell hero-inner">
      <div className="hero-copy">
        <h1 className="home-title"><span className="home-title-line"><PageArt type="home"/>Hello, I am</span><span className="home-name">{profile.name.includes('/') ? <>{profile.name.split('/')[0]}/<wbr/>{profile.name.split('/').slice(1).join('/')}</> : profile.name}<b>.</b></span></h1>
        <h2 className="developer-role">{profile.role.startsWith('I am a ') ? <>I am a <span>{profile.role.slice(7)}</span></> : profile.role}</h2>
        <p className="intro">{profile.intro}</p>
        <div className="actions"><a className="button primary" href="#projects">My Projects <span>↗</span></a><a className="button secondary" href="#contact">Contact Me <span>→</span></a></div>
      </div>
      <div className="portrait-area">
        <div className="orbit orbit-outer"/><div className="orbit orbit-inner"/>
        <div className="portrait"><img src={portrait} alt={'Portrait of ' + profile.name}/></div>
        <span className="spark spark-one">✦</span><span className="spark spark-two">✧</span>
        <span className="code-tag">&lt; developer /&gt;</span>
      </div>
    </div>
  </section>;
}

function About() {
  return <section className="section about-section" id="about-me"><div className="shell about-layout">
    <div className="about-copy">
      <div className="page-heading"><PageArt type="about"/><h1 className="section-title">About <em>Me</em></h1></div>
      <p>I’m a Technology Engineer, Web Developer, and Software Engineer passionate about building innovative digital solutions and turning ideas into reality.</p>
      <p>I have a strong interest in both software development and hardware engineering, especially IoT, Arduino, embedded systems, and smart technologies.</p>
      <p>I enjoy combining creativity, programming, and electronics to transform concepts into real-world projects. Whether it’s developing modern websites, building smart systems, or working with hardware, I’m always excited to explore new technologies, solve problems, and create something meaningful.</p>
      <div className="about-focus" aria-label="Areas of interest">
        <div className="focus-tags">{profile.focusAreas.map((area, index) => <span className={'focus-tag focus-' + index} key={area}>{area}</span>)}</div>
      </div>
      <blockquote>I don’t just write code — I build ideas into reality.</blockquote>
      <p className="about-signoff">From Ideas to Innovation. From Code to Reality.</p>
    </div>
  </div></section>;
}

function GroupIcon({ name }) {
  const paths = {
    'Programming Languages': <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/></>,
    'Web Development': <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01m-1 7-2 2 2 2m6-4 2 2-2 2"/></>,
    'IoT & Embedded Systems': <><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4"/><rect x="10" y="10" width="4" height="4" rx="1"/></>,
    'Tools & Technologies': <><path d="M14 6a5 5 0 0 0-6.6 6.6l-4.2 4.2a2.4 2.4 0 0 0 3.4 3.4l4.2-4.2A5 5 0 0 0 17.5 9l-3.2 3.2-2.5-2.5z"/></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Skills() {
  return <section className="section skills-section" id="skills"><div className="shell">
    <div className="page-heading"><PageArt type="skills"/><h1 className="section-title">My <em>Skills</em></h1></div>
    <div className="skill-groups">{profile.skillGroups.map((group, groupIndex) => <section className="skill-group" key={group.name} style={{'--order':groupIndex}}>
      <div className="skill-group-heading"><span className="group-icon"><GroupIcon name={group.name}/></span><h2>{group.name}</h2></div>
      <div className="skills-grid">{group.skills.map(([name, icon], index) => <div className="skill" key={name} style={{'--order':index}}><span className="skill-icon" aria-hidden="true">{icon}</span><strong>{name}</strong></div>)}</div>
    </section>)}</div>
  </div></section>;
}

function Tags({ tags }) {
  return <div className="tags">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>;
}

function ProjectCard({ project, index, onSelect }) {
  const Card = project.url ? 'a' : 'button';
  const action = project.url ? { href: project.url, target: '_blank', rel: 'noopener noreferrer' } : { onClick: () => onSelect(project) };
  return <Card className="project" style={{'--order':index}} {...action}>
    <div className="project-art" aria-hidden="true" style={{'--art-bg':project.background || 'linear-gradient(135deg,#49300e,#a97a1a)','--art-color':project.color || '#ffc72c'}}>
      {project.image ? <img src={project.image} alt=""/> : <div className="art-window"><div className="art-content"><i/><i/></div></div>}
    </div>
    <div className="project-body"><h3>{project.name}</h3><p>{project.description}</p><Tags tags={project.tags}/>{project.url && <span className="project-visit">Visit project ↗</span>}</div>
  </Card>;
}

function Projects() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  useEffect(() => { if (selected && !dialog.current.open) dialog.current.showModal(); }, [selected]);
  return <section className="section projects-section" id="projects"><div className="shell">
    <div className="page-heading"><PageArt type="projects"/><h1 className="section-title">My <em>Projects</em></h1></div>
    {profile.projects.length === 0 && <p className="section-desc">No projects to display yet.</p>}
    <div className="projects-grid">{profile.projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} onSelect={setSelected}/>)}</div>
    <dialog ref={dialog} onClose={() => setSelected(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <button className="close-dialog" aria-label="Close project details" onClick={() => dialog.current.close()}>×</button>
      {selected && <><h2>{selected.name}</h2><p id="dialog-description">{selected.description}</p><Tags tags={selected.tags}/>{selected.url && <a className="button primary project-link" href={selected.url} target="_blank" rel="noopener noreferrer">Open Project ↗</a>}</>}
    </dialog>
  </div></section>;
}

function SocialIcon({ name }) {
  if (name === 'TikTok') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M16.7 2.5c.2 3.1 2.1 5.1 5.1 5.4v3.5c-1.9-.1-3.6-.7-5.1-1.8v7.2a6.9 6.9 0 1 1-6.9-6.9c.4 0 .8 0 1.2.1v3.7a3.4 3.4 0 1 0 2.2 3.2V2.5h3.5Z"/></svg>;
  if (name === 'Instagram') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 7.8c.6 3.7 3 6 6.6 7.1l1.5-1.6-2.5-1.2-1.1 1a7.3 7.3 0 0 1-3.1-3.2l.9-1-1.1-2.3Z"/></svg>;
}

function Contact() {
  return <section className="section contact-section" id="contact"><div className="shell">
    <div className="page-heading"><PageArt type="contact"/><h1 className="section-title">Contact <em>Me</em></h1></div>
    <p className="section-desc">what are you waiting for? Come on, text me!</p>
    <div className="social-grid">{profile.socials.map(social => <a key={social.name} className="social-card" aria-label={social.name} title={social.name} href={social.url} target="_blank" rel="noopener noreferrer"><SocialIcon name={social.name}/></a>)}</div>
  </div></section>;
}

export default function App() {
  const [page, setPage] = useState(getPage);
  useEffect(() => {
    const onChange = () => { setPage(getPage()); window.scrollTo({top:0, behavior:'instant'}); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  useEffect(() => { document.title = profile.name + ' | ' + page; }, [page]);
  const Page = { Home, 'About Me': About, Skills, Projects, Contact }[page];
  return <><Header page={page}/><main><Page/></main><footer><div className="shell"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Home →</a></div></footer></>;
}
