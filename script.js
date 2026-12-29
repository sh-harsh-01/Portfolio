// ===== DATA =====
const MARQUEE_IMAGES = [
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/248bfc5d-56db-4239-9b8b-55d078c89c70.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/42da50f7-535b-49bc-a72a-0138b2f15755.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/55e16004-e636-4340-8194-9719ea9f0033.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0fcce704-0219-4d80-876f-fe1effbef7b5.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ec416072-5508-4057-81b3-db72b42c510c.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c77626df-fc94-46d4-a032-069923d39ef0.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5f31a038-b188-4d05-81e9-1427fc36609b.webp',
];

const EXPERIENCE = [
  {
    number: '01',
    company: 'Oyik AI',
    role: 'Software Engineer',
    period: 'September 2026 – Present',
    location: 'Remote',
    bullets: [
      'Develop full-stack web applications using React.js, Next.js, Node.js, and Express.js, building responsive UIs and scalable RESTful APIs integrated with databases and third-party services.',
      'Build AI chatbots and conversational AI agents using LLM APIs, prompt engineering, and n8n to handle customer queries, lead qualification, and routine business tasks.',
      'Design and deploy AI voice agents with Retell AI and Dograh for automated inbound/outbound calling, call routing, and real-time customer interactions.',
      'Automate business processes with n8n, connecting webhooks, APIs, CRMs, and databases to reduce manual effort and enable agentic AI workflows.',
    ],
  },
  {
    number: '02',
    company: 'SITA',
    role: 'Software Engineer',
    period: 'July 2025 – June 2026',
    location: 'Gurugram, Haryana',
    bullets: [
      'Engineered scalable RESTful APIs with Node.js and NestJS to extract, transform, and integrate flight data from Databricks, powering KPI analytics for an enterprise Airport Management System.',
      'Built full-stack features with Next.js and React.js, integrating data-visualization components with backend APIs for real-time airport performance insights.',
      'Optimized data processing and API workflows, improving efficiency by 30% and cutting dashboard response time by 20%; added Redis caching and Docker containerization.',
      'Maintained services for an Airport Management System across 8+ airports, improving availability by 25% through API reliability and backend optimization.',
      'Developed ground-operation software for the Volocopter project using C# and .NET for aircraft landing, routing, and ground-movement workflows.',
    ],
  },
  {
    number: '03',
    company: 'GeeksforGeeks',
    role: 'DSA Mentor Intern',
    period: 'March 2025 – July 2025',
    location: 'Noida, Uttar Pradesh',
    bullets: [
      'Mentored 200+ students in Data Structures and Algorithms through classes and doubt-solving sessions, solving 150+ coding problems.',
    ],
  },
];

const PROJECTS = [
  {
    number: '01',
    category: 'Personal Project · March 2024 – April 2024',
    name: 'TenantHub',
    summary: 'Full-stack renter management platform with Razorpay integration and automated payment-status tracking. Implemented JWT authentication and RBAC securing 100% of protected routes for 50+ active sessions, plus RESTful APIs handling 300+ requests (60% less manual reconciliation) with Redis caching and Docker.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Docker', 'JWT', 'Razorpay'],
    cta: 'View on GitHub',
    href: 'https://github.com/sh-harsh-01',
    images: {
      col1: [
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      ],
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    },
  },
  {
    number: '02',
    category: 'Enterprise · SITA · July 2025 – June 2026',
    name: 'Airport Management & Volocopter',
    summary: 'Built scalable Node.js/NestJS APIs extracting flight data from Databricks and Next.js/React.js dashboards across 8+ airports — improving efficiency by 30%, response time by 20%, and availability by 25%. Also built C#/.NET ground-operation software for Volocopter landing, routing, and ground movement.',
    tags: ['Node.js', 'NestJS', 'Next.js', 'React.js', 'Databricks', 'Redis', 'Docker', 'C#', '.NET'],
    cta: 'View LinkedIn',
    href: 'https://linkedin.com/in/harshsharma004',
    images: {
      col1: [
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      ],
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    },
  },
  {
    number: '03',
    category: 'AI & Automation · Oyik AI · Sep 2026 – Present',
    name: 'AI Voice Agents & n8n Workflows',
    summary: 'Designed and deployed conversational AI chatbots and AI voice agents with Retell AI and Dograh for automated inbound/outbound calling, call routing, and lead qualification — paired with agentic n8n automations connecting webhooks, APIs, CRMs, and databases.',
    tags: ['Retell AI', 'Dograh', 'n8n', 'LLM APIs', 'Prompt Engineering', 'React.js', 'Next.js', 'Node.js'],
    cta: 'Get in Touch',
    href: '#contact',
    images: {
      col1: [
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      ],
      col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    },
  },
];

const SKILLS = [
  {
    number: '01',
    title: 'Languages',
    featured: false,
    items: ['JavaScript', 'TypeScript', 'Java', 'C', 'C#', 'Python', 'SQL'],
  },
  {
    number: '02',
    title: 'AI & Automation',
    featured: true,
    badge: 'Core Focus',
    items: ['n8n', 'AI Agents', 'Chatbots', 'Retell AI', 'Dograh', 'LLM APIs', 'Workflow Automation'],
  },
  {
    number: '03',
    title: 'Frameworks & Libraries',
    featured: false,
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'NestJS', '.NET', 'Bootstrap'],
  },
  {
    number: '04',
    title: 'Tools & Platforms',
    featured: false,
    items: ['Docker', 'Redis', 'MongoDB', 'Databricks', 'Git', 'REST APIs', 'JWT', 'Postman', 'Razorpay'],
  },
];

const ACHIEVEMENTS = [
  {
    stat: '1900+',
    label: 'LeetCode Knight',
    desc: 'Peak rating with Knight Badge, ranking in the top 4% of coders worldwide.',
  },
  {
    stat: '946',
    label: 'BiWeekly Contest 129',
    desc: 'Global Rank out of 32,000+ participants on LeetCode.',
  },
  {
    stat: '#5',
    label: 'GeeksforGeeks',
    desc: 'Achieved Institution Rank 5, showcasing top-tier coding proficiency.',
  },
  {
    stat: '1634',
    label: 'CodeChef 3-Star',
    desc: 'Max rating in competitive programming contests.',
  },
];

const ABOUT_TEXT = "I\u2019m Harsh Sharma, a Software Engineer based in Gurugram building scalable full-stack web applications, RESTful APIs, conversational AI chatbots, voice agents, and agentic n8n automations. From enterprise aviation systems across 8+ airports to AI-powered products, I focus on fast, reliable software that solves real problems.";

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== RENDER MARQUEE =====
const row1Images = MARQUEE_IMAGES.slice(0, 11);
const row2Images = MARQUEE_IMAGES.slice(11);
const row1El = document.getElementById('marqueeRow1');
const row2El = document.getElementById('marqueeRow2');
const TILE_STEP = 420 + 12;

function createMarqueeTiles(images, container) {
  const tripled = [...images, ...images, ...images];
  tripled.forEach(src => {
    const div = document.createElement('div');
    div.className = 'marquee-tile';
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.decoding = 'async';
    div.appendChild(img);
    container.appendChild(div);
  });
}
createMarqueeTiles(row1Images, row1El);
createMarqueeTiles(row2Images, row2El);

// ===== RENDER ANIMATED TEXT (Word-wrapped) =====
const textContainer = document.getElementById('animatedText');
let globalCharIndex = 0;
const words = ABOUT_TEXT.split(' ');
words.forEach((word, wordIdx) => {
  const wordSpan = document.createElement('span');
  wordSpan.className = 'word';
  word.split('').forEach(char => {
    const span = document.createElement('span');
    span.className = 'char';
    span.dataset.index = String(globalCharIndex++);
    const placeholder = document.createElement('span');
    placeholder.className = 'char-placeholder';
    placeholder.textContent = char;
    const visible = document.createElement('span');
    visible.className = 'char-visible';
    visible.textContent = char;
    span.appendChild(placeholder);
    span.appendChild(visible);
    wordSpan.appendChild(span);
  });
  textContainer.appendChild(wordSpan);
  if (wordIdx < words.length - 1) {
    textContainer.appendChild(document.createTextNode(' '));
  }
});

// ===== RENDER EXPERIENCE =====
const experienceList = document.getElementById('experienceList');
EXPERIENCE.forEach((item, i) => {
  const wrap = document.createElement('div');
  wrap.className = 'experience-item-wrap fade-in';
  wrap.style.setProperty('--fade-y', '30px');
  wrap.dataset.delay = String(i * 100);
  const bulletsHtml = item.bullets.map(b => `<li>${b}</li>`).join('');
  let html = '';
  if (i > 0) html += '<div class="experience-divider"></div>';
  html += `
    <div class="experience-item">
      <span class="experience-number">${item.number}</span>
      <div class="experience-info">
        <div class="experience-top">
          <span class="experience-company">${item.company}</span>
          <div class="experience-role-row">
            <span class="experience-role">${item.role}</span>
            <span class="experience-meta">${item.period} &middot; ${item.location}</span>
          </div>
        </div>
        <ul class="experience-bullets">${bulletsHtml}</ul>
      </div>
    </div>
  `;
  wrap.innerHTML = html;
  experienceList.appendChild(wrap);
});

// ===== RENDER PROJECT CARDS =====
const projectCardsContainer = document.getElementById('projectCards');
PROJECTS.forEach((project, index) => {
  const container = document.createElement('div');
  container.className = 'project-card-container';
  const isExternal = project.href && /^https?:\/\//.test(project.href);
  const linkAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
  const tagsHtml = project.tags.map(t => `<span class="project-tag">${t}</span>`).join('');
  container.innerHTML = `
    <div class="project-card" style="top: ${index * 24}px;" data-project-index="${index}">
      <div class="project-card-header">
        <div class="project-card-meta">
          <span class="project-card-number">${project.number}</span>
          <div class="project-card-info">
            <span class="project-card-category">${project.category}</span>
            <span class="project-card-name">${project.name}</span>
            <p class="project-card-summary">${project.summary}</p>
            <div class="project-tags">${tagsHtml}</div>
          </div>
        </div>
        <a href="${project.href}" class="live-project-btn"${linkAttrs}>${project.cta}</a>
      </div>
      <div class="project-card-images">
        <div class="project-card-col1">
          <img src="${project.images.col1[0]}" alt="${project.name} preview 1" />
          <img src="${project.images.col1[1]}" alt="${project.name} preview 2" />
        </div>
        <div class="project-card-col2">
          <img src="${project.images.col2}" alt="${project.name} main" />
        </div>
      </div>
    </div>
  `;
  projectCardsContainer.appendChild(container);
});

// ===== RENDER SKILLS =====
const skillsGrid = document.getElementById('skillsGrid');
SKILLS.forEach((group, i) => {
  const card = document.createElement('div');
  card.className = `skill-card fade-in${group.featured ? ' featured' : ''}`;
  card.style.setProperty('--fade-y', '30px');
  card.dataset.delay = String(i * 90);
  const badgeHtml = group.badge ? `<span class="skill-badge">${group.badge}</span>` : '';
  const chipsHtml = group.items.map(item => `<span class="skill-chip">${item}</span>`).join('');
  card.innerHTML = `
    <div class="skill-card-top">
      <span class="skill-num">${group.number}</span>
      ${badgeHtml}
    </div>
    <h3 class="skill-card-title">${group.title}</h3>
    <div class="skill-chips">${chipsHtml}</div>
  `;
  skillsGrid.appendChild(card);
});

// ===== RENDER ACHIEVEMENTS =====
const achievementsGrid = document.getElementById('achievementsGrid');
ACHIEVEMENTS.forEach((ach, i) => {
  const card = document.createElement('div');
  card.className = 'achievement-card fade-in';
  card.style.setProperty('--fade-y', '24px');
  card.dataset.delay = String(i * 80);
  card.innerHTML = `
    <div class="achievement-stat">${ach.stat}</div>
    <div class="achievement-label">${ach.label}</div>
    <p class="achievement-desc">${ach.desc}</p>
  `;
  achievementsGrid.appendChild(card);
});

// ===== FADE-IN OBSERVER =====
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || '0', 10);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '50px', threshold: 0 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ===== MARQUEE SCROLL =====
const marqueeSection = document.getElementById('marqueeSection');
const row1SetWidth = row1Images.length * TILE_STEP;
const row2SetWidth = row2Images.length * TILE_STEP;

function wrapOffset(value, period) {
  return ((value % period) + period) % period;
}

function handleMarqueeScroll() {
  if (!marqueeSection) return;
  const rect = marqueeSection.getBoundingClientRect();
  const sectionTop = window.scrollY + rect.top;
  const scrolled = window.scrollY - sectionTop + window.innerHeight;
  const offset = scrolled * 0.3;

  const x1 = -row1SetWidth + wrapOffset(offset, row1SetWidth);
  const x2 = -row2SetWidth + wrapOffset(-offset, row2SetWidth);
  row1El.style.transform = `translate3d(${x1}px, 0, 0)`;
  row2El.style.transform = `translate3d(${x2}px, 0, 0)`;
}

// ===== ANIMATED TEXT SCROLL =====
const textChars = textContainer.querySelectorAll('.char-visible');
function handleTextScroll() {
  if (reducedMotion) return;
  const rect = textContainer.getBoundingClientRect();
  const viewH = window.innerHeight;
  const start = viewH * 0.8;
  const end = viewH * 0.2;
  const totalHeight = Math.max(1, rect.height + (start - end));
  const scrolled = start - rect.top;
  const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

  const total = textChars.length;
  textChars.forEach((charEl, i) => {
    const charProgress = i / total;
    const charStart = Math.max(0, charProgress - 0.1);
    const charEnd = Math.min(1, charProgress + 0.05);
    let opacity;
    if (progress <= charStart) opacity = 0.2;
    else if (progress >= charEnd) opacity = 1;
    else opacity = 0.2 + (0.8 * (progress - charStart) / (charEnd - charStart));
    charEl.style.opacity = opacity;
  });
}

// ===== PROJECT CARDS SCALE =====
const projectsSection = document.getElementById('projects');
const projectCards = document.querySelectorAll('.project-card');
function handleProjectScale() {
  if (!projectsSection || reducedMotion) return;
  const rect = projectsSection.getBoundingClientRect();
  const sectionHeight = projectsSection.scrollHeight;
  const denominator = Math.max(1, sectionHeight - window.innerHeight);
  const scrolled = -rect.top;
  const progress = Math.max(0, Math.min(1, scrolled / denominator));

  const totalCards = PROJECTS.length;
  projectCards.forEach(card => {
    const index = parseInt(card.dataset.projectIndex, 10);
    const rangeStart = index / totalCards;
    const targetScale = 1 - (totalCards - 1 - index) * 0.03;
    let scale;
    if (progress <= rangeStart) scale = 1;
    else scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
    scale = Math.max(targetScale, Math.min(1, scale));
    card.style.transform = `scale(${scale})`;
  });
}

// ===== MAGNET EFFECT =====
const magnetWrap = document.getElementById('magnetWrap');
const magnetInner = document.getElementById('magnetInner');
const MAGNET_PADDING = 150;
const MAGNET_STRENGTH = 3;

function handleMouseMove(e) {
  if (!magnetWrap || !magnetInner || reducedMotion) return;
  const rect = magnetWrap.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distX = Math.abs(centerX - e.clientX);
  const distY = Math.abs(centerY - e.clientY);

  if (distX < rect.width / 2 + MAGNET_PADDING && distY < rect.height / 2 + MAGNET_PADDING) {
    magnetInner.style.transition = 'transform 0.3s ease-out';
    const x = (e.clientX - centerX) / MAGNET_STRENGTH;
    const y = (e.clientY - centerY) / MAGNET_STRENGTH;
    magnetInner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  } else {
    magnetInner.style.transition = 'transform 0.6s ease-in-out';
    magnetInner.style.transform = 'translate3d(0, 0, 0)';
  }
}

// ===== CONTACT FORM (mailto draft fallback) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const topic = contactForm.elements.topic.value;
    const message = contactForm.elements.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email, and message.';
      formStatus.classList.add('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.classList.add('error');
      return;
    }

    const subject = encodeURIComponent(`${topic} — from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
    const mailtoHref = `mailto:harshsharma.iv@gmail.com?subject=${subject}&body=${body}`;

    formStatus.classList.remove('error');
    formStatus.innerHTML = `Thanks, ${name.replace(/[<>&"']/g, '')}! <a href="${mailtoHref}">Open draft in your email app</a> to send directly to harshsharma.iv@gmail.com.`;
    contactForm.reset();
  });
}

// ===== EVENT LISTENERS (rAF-throttled scroll) =====
let scrollTicking = false;
function updateScrollEffects() {
  handleMarqueeScroll();
  handleTextScroll();
  handleProjectScale();
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollEffects);
  }
}, { passive: true });

window.addEventListener('resize', () => {
  updateScrollEffects();
}, { passive: true });

window.addEventListener('mousemove', handleMouseMove, { passive: true });

// Initial calls
updateScrollEffects();
