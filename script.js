const projects = [
  {
    name: 'ThreadLine — Premium Apparel & Custom-Wear Platform',
    kind: 'Individual full-stack project · Ongoing development',
    status: 'In active development',
    desc: 'A premium apparel e-commerce platform with product variants, custom garment artwork, a loyalty club and a consent-based outfit-preview experience. Includes catalogue and inventory management, secure customer flows and server-verified pricing.',
    contribution: 'Building the full-stack platform with Angular 21, TypeScript, Node.js, Express and MongoDB. Current work includes the Custom Wear Studio, loyalty workflows, server-side pricing and stock validation, and the outfit-preview integration. The deployed storefront is available; online order creation and live payment processing are not yet enabled, while AI try-on remains a demo simulation unless a compatible provider is configured.',
    stack: ['Angular 21', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Vercel', 'Render'],
    github: 'https://github.com/supun22lakshan/Threadline',
    demo: 'https://threadline-kappa-three.vercel.app',
    mark: 'TL',
    tone: 'threadline'
  },
  {
    name: 'ShareHarvest — Surplus Food Sharing Platform',
    kind: 'Full-stack web application',
    desc: 'A MERN platform connecting food providers with recipients to make surplus food easier to discover and redistribute. Features donation listings, search and filters, reservation workflows, provider dashboards and moderation/reporting flows.',
    contribution: 'Full-stack project with a deployed React frontend and Express API. Includes authenticated provider and recipient workflows, protected operations and MongoDB-backed donation records.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Vercel', 'Render'],
    github: 'https://github.com/supun22lakshan/ShareHarvest',
    demo: 'https://share-harvest.vercel.app/',
    mark: 'SH',
    tone: 'shareharvest'
  },
  {
    name: 'AgriConnect — Agriculture Marketplace & Market Intelligence',
    kind: 'Individual full-stack project · Ongoing development',
    status: 'Deployed preview · In active development',
    desc: 'A Sri Lankan agricultural marketplace and farmer-support platform connecting farmers with retail and wholesale buyers, with produce discovery, order workflows and agricultural support tools.',
    contribution: 'Developing a full-stack platform with farmer/customer authentication and role-based access, farmer verification, produce listings with retail and wholesale pricing, search and filters, saved produce, price alerts, order tracking, inventory tools, reviews and live bidding. Agricultural support includes news and subsidy publishing, an agrarian service-centre directory, multilingual interface foundations and a Crop Doctor image-analysis service integration. Some hosted workflows depend on separately configured API, database and media services; Crop Doctor inference and several external integrations remain gated or unfinished.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'Mongoose', 'JWT', 'Socket.IO', 'Python', 'FastAPI', 'ONNX Runtime', 'Cloudinary', 'Vercel', 'Render'],
    github: 'https://github.com/supun22lakshan/agriconnect-arround-sri-lanka',
    demo: 'https://agriconnect-arround-sri-lanka.vercel.app/',
    mark: 'AC',
    tone: 'agriconnect'
  },
  {
    name: 'SkillTracking — Tutor Discovery & Learning Progress Platform',
    kind: 'Collaborative university project · Personal fork',
    desc: 'An academic platform concept combining tutor discovery, tutor profile management and student skill-progress tracking for STEM and ICT learning.',
    contribution: 'Maintained as a personal GitHub fork of the team repository. The repository contains tutor, student-progress, authentication-related and course-management code; individual module ownership is not specified in the README.',
    stack: ['HTML', 'Bootstrap', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    github: 'https://github.com/supun22lakshan/SkillTracking---Management-System-for-tutor-platform',
    mark: 'ST',
    tone: 'skilltracking'
  },
  {
    name: 'RideLink — Ride-Sharing Backend Microservices',
    kind: 'Collaborative university project · IT3130',
    desc: 'A Java Spring Boot microservices solution for a ride-sharing platform, organised into Account, Driver & Vehicle, Ride Management, and Fare & Payment services, each with its own MongoDB persistence boundary.',
    contribution: 'My contribution: Account Service. The complete team project is presented here, while this portfolio specifically identifies the Account Service as my part.',
    stack: ['Java 17+', 'Spring Boot', 'Spring Data MongoDB', 'Swagger / OpenAPI', 'JUnit 5', 'Maven'],
    github: 'https://github.com/hesarapamuditha/ride-link-heros',
    mark: 'RL',
    tone: 'ridelink'
  }
];

const courses = [
  'From Relational Model (SQL) to MongoDB Document Model',
  'Optimizing MongoDB Performance with Tuning Tools',
  'MongoDB Overview: Core Concepts and Architecture',
  'MongoDB Query Optimization Techniques',
  'MongoDB Schema Design Patterns and Anti-patterns',
  'CRUD Operations in MongoDB',
  'MongoDB Indexing Design Fundamentals',
  'MongoDB Aggregation Fundamentals',
  'MongoDB Advanced Schema Design Patterns and Anti-patterns',
  'MongoDB Schema Design Optimization',
  'MongoDB Sharding Strategies',
  'Monitoring MongoDB with Built-in Tools'
];

const projectGrid = document.querySelector('#project-grid');
projectGrid.innerHTML = projects.map((project, index) => `
  <article class="project-card">
    <div class="project-art art-${index + 1} ${project.tone}">
      <span>${project.mark}</span>
      <small>${project.kind}</small>
      <div class="art-decoration"><i class="fa-solid fa-code"></i><i class="fa-solid fa-layer-group"></i><i class="fa-solid fa-database"></i></div>
    </div>
    <div class="project-body">
      <p class="project-kind">${project.kind}</p>
      ${project.status ? `<span class="project-status">${project.status}</span>` : ''}
      <h3>${project.name}</h3>
      <p>${project.desc}</p>
      <p class="contribution"><strong>Contribution:</strong> ${project.contribution}</p>
      <div class="tech-list">${project.stack.map(tech => `<span>${tech}</span>`).join('')}</div>
      <div class="project-links"><a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub repository <i class="fa-brands fa-github"></i></a>${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer">Live demo <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}</div>
    </div>
  </article>
`).join('');

document.querySelector('#course-list').innerHTML = courses.map((course, index) => `
  <div class="course-item"><span class="course-index">${String(index + 1).padStart(2, '0')}</span><span>${course}</span><i class="fa-solid fa-circle-check"></i></div>
`).join('');

const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  themeButton.querySelector('i').className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('i').className = 'fa-solid fa-bars';
}));

document.querySelector('#year').textContent = new Date().getFullYear();
