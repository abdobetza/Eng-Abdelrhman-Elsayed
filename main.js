const pages = ['Home', 'About Me', 'Projects', 'Skills', 'Contact'];
const hashFor = page => '#' + page.toLowerCase().replaceAll(' ', '-');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const pageElement = document.getElementById('page');
const navigation = document.getElementById('navigation');
const menu = document.querySelector('.menu-toggle');

const artPaths = {
  home: '<rect x="5" y="5" width="30" height="25" rx="4"/><path d="M5 12h30M10 8.5h.1m4 0h.1m-3 10 4 3-4 3m9 0h6"/>',
  about: '<circle cx="20" cy="12" r="6"/><path d="M8 31c0-7 5-11 12-11s12 4 12 11z"/><path d="m28 6 3-3 3 3"/>',
  projects: '<path d="M4 11a4 4 0 0 1 4-4h8l4 4h12a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="m13 20 4 3-4 3m9 0h5"/>',
  skills: '<path d="m20 4 16 8-16 8L4 12zM5 19l15 8 15-8M5 25l15 8 15-8"/>',
  contact: '<path d="m4 17 32-12-10 28-7-10-9 4 3-8zM13 19 36 5 19 23"/>'
};
function art(type) {
  return `<span class="page-art" aria-hidden="true"><svg viewBox="0 0 40 38" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${artPaths[type]}</svg><span class="art-glint">✦</span></span>`;
}
function heading(type, title) {
  return `<div class="page-heading">${art(type)}<h1 class="section-title">${title}</h1></div>`;
}
function home() {
  const name = escapeHTML(profile.name).replace('/', '/<wbr>');
  const role = profile.role.startsWith('I am a ') ? `I am a <span>${escapeHTML(profile.role.slice(7))}</span>` : escapeHTML(profile.role);
  return `<section class="hero" id="home"><div class="shell hero-inner">
    <div class="hero-copy"><h1 class="home-title"><span class="home-title-line">${art('home')}Hello, I am</span><span class="home-name">${name}<b>.</b></span></h1>
    <h2 class="developer-role">${role}</h2><p class="intro">${escapeHTML(profile.intro)}</p>
    <div class="actions"><a class="button primary" href="#projects">My Projects <span>↗</span></a><a class="button secondary" href="#contact">Contact Me <span>→</span></a></div></div>
    <div class="portrait-area"><div class="orbit orbit-outer"></div><div class="orbit orbit-inner"></div>
    <div class="portrait"><img src="./assets/abdelrhman-portrait.jpg" alt="Portrait of ${escapeHTML(profile.name)}"></div>
    <span class="spark spark-one">✦</span><span class="spark spark-two">✧</span><span class="code-tag">&lt; developer /&gt;</span></div>
  </div></section>`;
}
function about() {
  return `<section class="section about-section" id="about-me"><div class="shell about-layout"><div class="about-copy">
    ${heading('about', 'About <em>Me</em>')}
    <p>I’m a Technology Engineer, Web Developer, and Software Engineer passionate about building innovative digital solutions and turning ideas into reality.</p>
    <p>I have a strong interest in both software development and hardware engineering, especially IoT, Arduino, embedded systems, and smart technologies.</p>
    <p>I enjoy combining creativity, programming, and electronics to transform concepts into real-world projects. Whether it’s developing modern websites, building smart systems, or working with hardware, I’m always excited to explore new technologies, solve problems, and create something meaningful.</p>
    <div class="about-focus" aria-label="Areas of interest"><div class="focus-tags">${profile.focusAreas.map((area, index) => `<span class="focus-tag focus-${index}">${escapeHTML(area)}</span>`).join('')}</div></div>
    <blockquote>I don’t just write code — I build ideas into reality.</blockquote>
    <p class="about-signoff">From Ideas to Innovation. From Code to Reality.</p>
  </div></div></section>`;
}
const groupPaths = {
  'Programming Languages': '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  'Web Development': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01m-1 7-2 2 2 2m6-4 2 2-2 2"/>',
  'IoT & Embedded Systems': '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4"/><rect x="10" y="10" width="4" height="4" rx="1"/>',
  'Tools & Technologies': '<path d="M14 6a5 5 0 0 0-6.6 6.6l-4.2 4.2a2.4 2.4 0 0 0 3.4 3.4l4.2-4.2A5 5 0 0 0 17.5 9l-3.2 3.2-2.5-2.5z"/>'
};
function skills() {
  const groups = profile.skillGroups.map((group, index) => `<section class="skill-group" style="--order:${index}">
    <div class="skill-group-heading"><span class="group-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${groupPaths[group.name] || ''}</svg></span><h2>${escapeHTML(group.name)}</h2></div>
    <div class="skills-grid">${group.skills.map(([name, icon], i) => `<div class="skill" style="--order:${i}"><span class="skill-icon" aria-hidden="true">${escapeHTML(icon)}</span><strong>${escapeHTML(name)}</strong></div>`).join('')}</div>
  </section>`).join('');
  return `<section class="section skills-section" id="skills"><div class="shell">${heading('skills', 'My <em>Skills</em>')}<div class="skill-groups">${groups}</div></div></section>`;
}
function tags(items) {
  return `<div class="tags">${items.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>`;
}
function projects() {
  const cards = profile.projects.map((project, index) => {
    const tag = project.url ? 'a' : 'button';
    const action = project.url ? `href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer"` : `type="button" data-project="${index}"`;
    const image = project.image ? `<img src="${escapeHTML(project.image)}" alt="">` : '<div class="art-window"><div class="art-content"><i></i><i></i></div></div>';
    return `<${tag} class="project" style="--order:${index}" ${action}>
      <div class="project-art" aria-hidden="true" style="--art-bg:${escapeHTML(project.background || 'linear-gradient(135deg,#49300e,#a97a1a)')};--art-color:${escapeHTML(project.color || '#ffc72c')}">${image}</div>
      <div class="project-body"><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p>${tags(project.tags)}${project.url ? '<span class="project-visit">Visit project ↗</span>' : ''}</div>
    </${tag}>`;
  }).join('');
  return `<section class="section projects-section" id="projects"><div class="shell">${heading('projects', 'My <em>Projects</em>')}
    ${cards ? '' : '<p class="section-desc">No projects to display yet.</p>'}<div class="projects-grid">${cards}</div>
    <dialog><button class="close-dialog" aria-label="Close project details">×</button><div class="dialog-content"></div></dialog>
  </div></section>`;
}
const socialPaths = {
  TikTok: '<path d="M16.7 2.5c.2 3.1 2.1 5.1 5.1 5.4v3.5c-1.9-.1-3.6-.7-5.1-1.8v7.2a6.9 6.9 0 1 1-6.9-6.9c.4 0 .8 0 1.2.1v3.7a3.4 3.4 0 1 0 2.2 3.2V2.5h3.5Z"/>',
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1"/>',
  WhatsApp: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 7.8c.6 3.7 3 6 6.6 7.1l1.5-1.6-2.5-1.2-1.1 1a7.3 7.3 0 0 1-3.1-3.2l.9-1-1.1-2.3Z"/>'
};
function contact() {
  const links = profile.socials.map(social => {
    const svgStyle = social.name === 'WhatsApp' ? 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"';
    return `<a class="social-card" aria-label="${escapeHTML(social.name)}" title="${escapeHTML(social.name)}" href="${escapeHTML(social.url)}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" ${svgStyle}>${socialPaths[social.name] || ''}</svg></a>`;
  }).join('');
  return `<section class="section contact-section" id="contact"><div class="shell">${heading('contact', 'Contact <em>Me</em>')}
    <p class="section-desc">what are you waiting for? Come on, text me!</p><div class="social-grid">${links}</div>
  </div></section>`;
}
const renderers = { Home: home, 'About Me': about, Projects: projects, Skills: skills, Contact: contact };
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
function renderPage() {
  const page = pages.find(item => hashFor(item) === location.hash) || 'Home';
  navigation.innerHTML = pages.map(item => `<a href="${hashFor(item)}" class="${item === page ? 'active' : ''}" ${item === page ? 'aria-current="page"' : ''}>${item}</a>`).join('');
  pageElement.innerHTML = renderers[page]();
  document.title = profile.name + ' | ' + page;
  closeMenu();
  window.scrollTo(0, 0);
  const dialog = pageElement.querySelector('dialog');
  if (dialog) {
    pageElement.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
      const project = profile.projects[Number(button.dataset.project)];
      dialog.querySelector('.dialog-content').innerHTML = `<h2>${escapeHTML(project.name)}</h2><p id="dialog-description">${escapeHTML(project.description)}</p>${tags(project.tags)}`;
      dialog.showModal();
    }));
    dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
}
document.getElementById('brand-name').textContent = profile.name;
document.getElementById('copyright').textContent = `© ${new Date().getFullYear()} ${profile.name}`;
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.querySelector('.header').addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
window.addEventListener('hashchange', renderPage);
renderPage();
