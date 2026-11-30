
/* ===== EDIT YOUR CONTENT HERE ONLY =====
   Each project uses the same fields:
   title, tag, featured, image, summary, approach, outcome (optional),
   tools (list), link: { label, url } (optional)                          */
const SITE = {
  name: "Sri Vaishnavi Akkaraju",
  email: "srivaishnaviakkaraju@gmail.com",
  linkedin: "https://www.linkedin.com/in/sri-vaishnavi-akkaraju/",
  github: "https://github.com/VaishnaviAkkaraju13/",
  inquix: {
    name: "Inquix",
    url: "https://inquixconsulting.com/",
    tagline: "Business analysis and AI automation for small businesses",
    text: "I founded Inquix to build LLM-powered n8n workflows that automate email, WhatsApp, accounts payable and accounts receivable, and to connect AI to client systems through REST APIs and webhooks."
  },
  nav: [
    ["Home", "index.html"], ["About", "about.html"], ["Projects", "projects.html"],
    ["Inquix", "https://inquixconsulting.com/"], ["Contact", "contact.html"]
  ],
  skills: {
    "LLM applications": ["RAG pipelines", "Embeddings and semantic search", "Gemini API", "FastAPI", "Evaluation scripts", "Prompt design"],
    "Automation and integration": ["n8n", "Workflow automation", "REST APIs", "Webhooks", "Business-system integration"],
    "Programming and data": ["Python", "SQL", "R", "Java", "Excel", "Power BI", "Data validation and reconciliation"]
  },
  projects: [
    { title: "Inquix Knowledge Assistant", tag: "AI", featured: true,
      image: "assets/img/projects/inquix-assistant.svg",
      summary: "Question-answering API that answers from business documents and cites its sources.",
      approach: "Embeds documents, retrieves the most relevant chunks and answers with source citations. A confidence threshold declines out-of-scope questions without calling the LLM.",
      outcome: "Answered all 7 in-scope test questions with the right source and declined all 3 out-of-scope ones, at about 1.3 s per answer.",
      tools: ["Python", "FastAPI", "Embeddings", "Gemini API"],
      link: { label: "View on GitHub", url: "https://github.com/VaishnaviAkkaraju13/Inquix-knowledge-assistant" } },
    { title: "AI Voice Calling Assistant", tag: "AI", featured: true,
      image: "assets/img/projects/voice-agent.svg",
      summary: "AI voice agent that handles calls in natural Telugu, Hindi and English.",
      approach: "Built on Omnidim with a conversational prompt that qualifies leads, answers product questions and captures requirement, location and callback time.",
      outcome: "Working agent for lead qualification, product questions and callback scheduling.",
      tools: ["Omnidim", "Prompt design", "Telugu", "Hindi", "English"],
      link: null },
    { title: "Mutual Fund AUM Dashboard", tag: "Analytics", featured: true,
      image: "assets/img/projects/mf-aum-dashboard.svg",
      summary: "Excel dashboard on Indian mutual fund industry AUM for Q1 FY27 (₹84.6 lakh crore across 47 AMCs).",
      approach: "Cleaned scheme-level AMFI data from Kaggle and built formula-driven tables for asset mix, direct vs regular plans and AMC concentration, with a reconciliation check against AMFI totals.",
      outcome: "Equity is 42% of AAUM, direct plans are 38%, and the top-5 AMCs hold 56%.",
      tools: ["Excel", "Formulas", "Data cleaning", "Reconciliation"],
      link: { label: "View on GitHub", url: "https://github.com/VaishnaviAkkaraju13/Mutual-Fund-AUM-Dashboard" } },
    { title: "Healthcare Metrics Analysis", tag: "Power BI", featured: false,
      image: "assets/img/projects/healthcare-metrics.svg",
      summary: "Analysis of the factors behind student stress.",
      approach: "Examined psychological, physiological, environmental, academic and social factors using R and Power BI.",
      outcome: "",
      tools: ["R", "Power BI"],
      link: { label: "View on GitHub", url: "https://github.com/VaishnaviAkkaraju13/Health-care-Metrics-Analysis-of-students" } },
    { title: "Healthcare Client Delivery: Pharmacy Ordering App and Dental Booking Website", tag: "Delivery & Product", featured: true,
      image: "assets/img/projects/clinic-package.svg",
      summary: "End-to-end delivery for an owner-operated pharmacy and dental clinic: a product-booking app for the pharmacy and an appointment-booking website for the clinic, with automation as a phased roadmap.",
      approach: "Worked directly with the owners as sponsors and decision-makers to elicit requirements, define scope and prioritise features. Phase 1 covered the core products: a pharmacy app where customers book products, and a dental website with appointment booking, doctor profiles and a services catalogue. Phase 2 positioned automation add-ons (appointment and refill reminders, review requests, follow-ups) as prioritised backlog items. Documented the solution for handover and kept components reusable across clients.",
      outcome: "",   /* add only what is true: go-live date, bookings received, time saved, adoption */
      tools: ["Requirements gathering", "Scope and prioritisation", "Phased delivery", "n8n", "Documentation"],
      link: { label: "Visit Inquix", url: "https://inquixconsulting.com/" } },

    /* NEW PROJECT: ProductPilot */
    { title: "ProductPilot – AI-Assisted Product & Project Management", tag: "Product Management", featured: true,
      image: "assets/img/projects/productpilot-portfolio-banner.svg",
      summary: "Conceptualised an AI-assisted platform to streamline the product lifecycle, from idea discovery and requirements definition to sprint execution and release planning.",
      approach: "Defined the product vision, target users and MVP scope. Mapped product workflows covering AI-assisted PRD generation, user stories, backlog prioritisation, sprint planning and project tracking, with an initial technical architecture.",
      outcome: "Established a structured product roadmap connecting product discovery, requirements engineering and Agile delivery. Defined the core MVP capabilities and development priorities.",
      tools: ["Product Strategy", "Product Discovery", "PRD & Requirements Engineering", "Agile & Scrum", "Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
      link: null }
  ]
};
/* ======================================== */

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const page = location.pathname.split("/").pop() || "index.html";
const ext = (u) => (u.startsWith("http") ? ' target="_blank" rel="noopener"' : "");

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653 3.285-1.23 3.285-1.23.645 1.653.12 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'
};

function render() {
  const h = $("[data-header]");
  if (h) h.outerHTML = `<header><div class="wrap">
    <a class="brand" href="index.html"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="2" y="14" width="6" height="10" fill="#5b3fc4"/><rect x="10" y="8" width="6" height="16" fill="#8a70e6"/><rect x="18" y="2" width="6" height="22" fill="#b9a6f5"/></svg><span>${SITE.name}</span></a>
    <nav aria-label="Main">${SITE.nav.map(([l, f]) => `<a href="${f}"${f === page ? ' aria-current="page"' : ""}${ext(f)}>${l}</a>`).join("")}</nav></div></header>`;

  const f = $("[data-footer]");
  if (f) f.outerHTML = `<footer>© ${new Date().getFullYear()} ${SITE.name}</footer>`;

  const iq = $("[data-inquix]");
  if (iq) iq.outerHTML = `<div class="wrap"><div class="connect">
    <div><h2>${SITE.inquix.name}</h2><p style="max-width:520px"><strong>${SITE.inquix.tagline}.</strong> ${SITE.inquix.text}</p></div>
    <div class="links"><a href="${SITE.inquix.url}" target="_blank" rel="noopener">Visit Inquix</a></div></div></div>`;

  const c = $("[data-connect]");
  if (c) c.outerHTML = `<div class="wrap"><div class="connect">
    <div><h2>Let’s Connect</h2><p>Open to opportunities, collaborations and conversations around Data, AI and Automation.</p></div>
    <div class="links" data-links></div></div></div>`;

  document.querySelectorAll("[data-links]").forEach((el) => {
    el.innerHTML = `<a href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}LinkedIn</a>
      <a href="${SITE.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}GitHub</a>
      <a href="mailto:${SITE.email}" aria-label="Email">${ICONS.email}Email</a>`;
  });

  const sk = $("[data-skills]");
  if (sk) sk.innerHTML = Object.entries(SITE.skills).map(([g, items]) =>
    `<div><h3 style="font:600 17px var(--sans);margin-bottom:10px">${g}</h3><ul class="chips">${items.map((i) => `<li>${i}</li>`).join("")}</ul></div>`).join("");

  const grid = $("[data-projects]");
  if (grid) {
    const thumbStyle = "height:auto;aspect-ratio:16/9;padding:0;display:block;overflow:hidden;background:#ece6fb";
    const imgStyle = "display:block;width:100%;height:100%;object-fit:cover";
    const card = (p) => {
      const rows = [["Approach", p.approach], ["Outcome", p.outcome]].filter((r) => r[1])
        .map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
      const tools = (p.tools || []).map((t) => `<li>${esc(t)}</li>`).join("");
      const link = p.link && p.link.url ? `<a class="proj-link" href="${p.link.url}"${ext(p.link.url)}>${esc(p.link.label)} →</a>` : "";
      return `<article class="proj">
        <div class="thumb has-img" style="${thumbStyle}"><img src="${p.image}" alt="${esc(p.title)} illustration" loading="lazy" style="${imgStyle}"></div>
        <div class="info"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        ${rows ? `<dl class="rows">${rows}</dl>` : ""}${tools ? `<ul class="chips small">${tools}</ul>` : ""}${link}</div></article>`;
    };
    const draw = (tag) => {
      const list = SITE.projects.filter((p) => (grid.dataset.projects === "featured" ? p.featured : true) && (!tag || p.tag === tag));
      grid.innerHTML = list.map(card).join("");
    };
    draw();
    const fl = $("[data-filters]");
    if (fl) {
      const tags = ["All", ...new Set(SITE.projects.map((p) => p.tag))];
      fl.innerHTML = tags.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${t}</button>`).join("");
      fl.addEventListener("click", (e) => {
        if (e.target.tagName !== "BUTTON") return;
        fl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === e.target));
        draw(e.target.textContent === "All" ? "" : e.target.textContent);
      });
    }
  }

  const more = $("[data-more]");
  if (more) more.innerHTML = `Want to see more? <a href="${SITE.github}" target="_blank" rel="noopener">View more projects on my GitHub →</a>`;

  const form = $("[data-inquiry]");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Inquiry: " + d.get("topic"))}&body=${encodeURIComponent(body)}`;
  });
}
document.addEventListener("DOMContentLoaded", render);
