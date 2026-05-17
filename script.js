const sample = {
  fullName: "Aarav Sharma",
  targetRole: "Frontend Developer",
  level: "Mid level",
  tone: "Confident",
  location: "Remote",
  experience: "Built responsive ecommerce pages, improved website speed, worked with designers, fixed UI bugs, and helped launch new product pages.",
  skills: "React, JavaScript, CSS, accessibility, performance, Git",
  jobNeed: "The company needs a frontend developer who can build clean interfaces, improve conversion, collaborate with product teams, and ship reliable features quickly."
};

const form = document.querySelector("#resume-form");
const output = document.querySelector("#output");
const tabs = document.querySelectorAll(".tab");
const jobQuery = document.querySelector("#jobQuery");
const jobLinks = document.querySelector("#jobLinks");
const jobMatches = document.querySelector("#jobMatches");
let activeTab = "resume";
let currentPack = {};

function cleanList(value) {
  return value
    .split(/,|\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function sentenceFromExperience(text) {
  const trimmed = text.trim().replace(/\s+/g, " ");
  return trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
}

function actionPhrase(text) {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\.$/, "")
    .replace(/^the company needs\s+/i, "")
    .replace(/^needs\s+/i, "")
    .replace(/^(someone|a candidate|an applicant|a [a-z ]{1,40}? developer|an [a-z ]{1,40}? specialist)\s+(who can|to)\s*/i, "")
    .replace(/^someone who can\s*/i, "")
    .replace(/^who can\s*/i, "");
}

function getFormData() {
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[character]));
}

function roleHas(role, keyword) {
  return role.toLowerCase().includes(keyword);
}

function makePack(data) {
  const skills = cleanList(data.skills);
  const topSkills = skills.slice(0, 4).join(", ");
  const experience = sentenceFromExperience(data.experience);
  const role = data.targetRole.trim() || "target role";
  const name = data.fullName.trim() || "Candidate";
  const safeName = escapeHtml(name);
  const safeRole = escapeHtml(role);
  const safeTopSkills = escapeHtml(topSkills || "clear communication, delivery, and problem solving");
  const safeExperience = escapeHtml(experience);
  const need = sentenceFromExperience(data.jobNeed);
  const needAction = actionPhrase(data.jobNeed) || "contribute quickly to the team's goals";
  const safeNeedAction = escapeHtml(needAction);
  const level = data.level.toLowerCase();
  const safeLevel = escapeHtml(level);
  const toneLead = {
    Confident: "I can help your team ship cleaner interfaces faster.",
    Warm: "I would be excited to bring practical care and momentum to your team.",
    Direct: "I can contribute immediately to the frontend work your team needs.",
    Executive: "My experience aligns with your need for reliable delivery and measurable product impact."
  }[data.tone] || "I can help your team move faster.";

  return {
    resume: {
      title: `${name} - ${role}`,
      html: `
        <h4>Professional summary</h4>
        <p>${safeName} is a ${safeLevel} ${safeRole} with hands-on experience turning product needs into usable, responsive interfaces. Strengths include ${safeTopSkills}.</p>
        <h4>Targeted experience bullets</h4>
        <ul>
          <li>Built and refined user-facing features with attention to usability, responsiveness, and maintainable frontend code.</li>
          <li>Translated product and design requirements into production-ready interface updates.</li>
          <li>Improved user experience by addressing performance issues, interface bugs, and accessibility details.</li>
          <li>Applied ${escapeHtml(topSkills || "core role skills")} to support faster launches and more reliable delivery.</li>
        </ul>
        <h4>Experience source</h4>
        <p>${safeExperience}</p>
      `
    },
    cover: {
      title: `${name} cover letter`,
      html: `
        <p>Dear Hiring Team,</p>
        <p>${escapeHtml(toneLead)} I am applying for the ${safeRole} role because your team needs someone who can ${safeNeedAction}.</p>
        <p>In my recent work, I have ${escapeHtml(experience.charAt(0).toLowerCase() + experience.slice(1))} I am comfortable working across product, design, and engineering details, and I care about delivering interfaces that feel clear to users and dependable for the business.</p>
        <p>I would welcome the chance to discuss how my experience with ${escapeHtml(topSkills || "the role's core skills")} can support your team.</p>
        <p>Sincerely,<br>${safeName}</p>
      `
    },
    pitch: {
      title: `${name} recruiter pitch`,
      html: `
        <p>Hi, I am ${safeName}, a ${safeLevel} ${safeRole}. I have experience with ${escapeHtml(topSkills || "frontend delivery")} and have worked on projects where clean interfaces, speed, and product collaboration mattered.</p>
        <p>I noticed this role needs someone who can ${safeNeedAction}. That is a strong match for the work I have done, and I would be glad to share examples.</p>
      `
    },
    linkedin: {
      title: `${name} LinkedIn post draft`,
      html: `
        <p>I am exploring ${safeRole} opportunities where I can help teams ${safeNeedAction}.</p>
        <p>Recently, I have ${escapeHtml(experience.charAt(0).toLowerCase() + experience.slice(1))} That work helped me sharpen my strengths in ${escapeHtml(topSkills || "delivery, collaboration, and problem solving")}.</p>
        <p>I am especially interested in teams that care about clear product thinking, reliable execution, and user-friendly experiences.</p>
        <p>If you know of a ${safeRole} role that could be a good fit, I would be grateful for a lead or introduction.</p>
        <p>#OpenToWork #${escapeHtml(role.replace(/[^a-z0-9]/gi, ""))} #JobSearch</p>
      `
    }
  };
}

function buildJobSuggestions(data) {
  const skills = cleanList(data.skills);
  const role = data.targetRole.trim() || "Frontend Developer";
  const location = data.location.trim() || "Remote";
  const topSkillText = skills.slice(0, 3).join(" ");
  const baseQuery = [role, topSkillText, location].filter(Boolean).join(" ");
  const encodedQuery = encodeURIComponent(baseQuery);
  const encodedRole = encodeURIComponent(role);
  const encodedLocation = encodeURIComponent(location);
  const googleJobs = `https://www.google.com/search?q=${encodedQuery}%20jobs&ibp=htl%3Bjobs`;
  const searchLinks = [
    { label: "Google Jobs", url: googleJobs },
    { label: "LinkedIn", url: `https://www.linkedin.com/jobs/search/?keywords=${encodedRole}&location=${encodedLocation}` },
    { label: "Indeed", url: `https://www.indeed.com/jobs?q=${encodedRole}&l=${encodedLocation}` },
    { label: "Wellfound", url: `https://wellfound.com/jobs?query=${encodedRole}` }
  ];
  const roleTemplates = roleHas(role, "frontend") || roleHas(role, "front-end")
    ? [
        ["Frontend Developer", "Best match for your current target role and interface-building experience."],
        ["React Developer", "Strong fit when React and JavaScript are core skills."],
        ["UI Engineer", "Good fit for product teams that care about polished user experience."]
      ]
    : [
        [role, "Best match for your current target role."],
        [`${role} Specialist`, "Useful when the company wants a narrower skill focus."],
        [`${role} Associate`, "Good search angle for entry or mid-level openings."]
      ];

  return { baseQuery, searchLinks, roleTemplates };
}

function renderJobs(data) {
  const suggestions = buildJobSuggestions(data);
  jobQuery.textContent = suggestions.baseQuery;
  jobLinks.innerHTML = "";
  jobMatches.innerHTML = "";

  suggestions.searchLinks.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "job-link";
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = link.label;
    jobLinks.append(anchor);
  });

  suggestions.roleTemplates.forEach(([title, reason]) => {
    const card = document.createElement("article");
    card.className = "job-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = reason;

    const query = document.createElement("span");
    query.textContent = `${title} · ${data.location.trim() || "Remote"}`;

    const link = document.createElement("a");
    link.href = `https://www.google.com/search?q=${encodeURIComponent(`${title} ${data.location.trim() || "Remote"} jobs`)}&ibp=htl%3Bjobs`;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Search jobs";

    card.append(heading, description, query, link);
    jobMatches.append(card);
  });
}

function render() {
  const view = currentPack[activeTab];
  output.innerHTML = view.html;
}

function setActiveTab(nextTab) {
  activeTab = currentPack[nextTab] ? nextTab : "resume";
  tabs.forEach((item) => {
    const isActive = item.dataset.tab === activeTab;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-selected", String(isActive));
  });
  render();
}

function generate() {
  const data = getFormData();
  currentPack = makePack(data);
  setActiveTab(activeTab);
  renderJobs(data);
}

function resetSample() {
  Object.entries(sample).forEach(([key, value]) => {
    const field = form.elements[key];
    if (field) field.value = value;
  });
  generate();
}

function getPlainText() {
  const view = currentPack[activeTab];
  const temp = document.createElement("div");
  temp.innerHTML = view.html;
  return `${view.title}\n\n${temp.innerText.trim()}\n`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generate();
});

document.querySelector("#clearBtn").addEventListener("click", resetSample);

document.querySelector("#copyBtn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(getPlainText());
});

document.querySelector("#downloadBtn").addEventListener("click", () => {
  const blob = new Blob([getPlainText()], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${activeTab}-draft.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
});

document.querySelector("#printBtn").addEventListener("click", () => {
  window.print();
});

window.addEventListener("hashchange", () => {
  const tabName = window.location.hash.replace("#output-", "");
  setActiveTab(tabName);
});

activeTab = window.location.hash.replace("#output-", "") || "resume";
generate();
