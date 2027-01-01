import {
  SkillsInfo,
  experiences,
  education,
  projects,
  socialLinks,
} from "../constants";

const CV_URL =
  "https://drive.google.com/file/d/1jynsTi4EyYbwoi4O0kSOpBcvYWPCJKxw/view?usp=sharing";
const EMAIL = "swarajphalke555@gmail.com";

const getSocialUrl = (name) =>
  socialLinks.find((s) => s.name.toLowerCase() === name.toLowerCase())?.url ||
  "";

export const QUICK_PROMPTS = [
  "About Swaraj",
  "Current role",
  ".NET skills",
  "Best projects",
  "Total experience",
  "Education",
  "Certifications",
  "How to contact?",
];

const listSkillNames = (categoryTitle) =>
  SkillsInfo.find((c) => c.title.toLowerCase() === categoryTitle.toLowerCase())
    ?.skills.map((s) => s.name)
    .join(", ") || "";

const findMatchingProject = (q) => {
  const normalized = q.toLowerCase();
  return projects.find((project) => {
    const titleKey = project.title.toLowerCase().split("—")[0].trim();
    if (titleKey.length >= 4 && normalized.includes(titleKey)) return true;
    const words = titleKey.split(/\s+/).filter((w) => w.length >= 4);
    return words.some(
      (w) =>
        normalized.includes(w) &&
        !["real", "time", "chat", "clone", "react", "app"].includes(w)
    );
  });
};

const findSpecificSkill = (q) => {
  const normalized = q.toLowerCase();
  const matches = [];
  for (const cat of SkillsInfo) {
    for (const skill of cat.skills) {
      const name = skill.name.toLowerCase();
      if (
        name === "c#"
          ? normalized.includes("c#") || normalized.includes("csharp")
          : normalized.includes(name)
      ) {
        matches.push({ name: skill.name, category: cat.title });
      }
    }
  }
  return matches;
};

const RULES = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening", "yo"],
    exactOnly: true,
    respond: () => ({
      text: "Hey there. I'm **Edith** — keeping watch over Swaraj's portfolio.\n\nGo ahead, ask about his **.NET experience**, **Senwell role**, **projects**, or **how to steal him for your team**.",
      suggestions: ["Current role", ".NET skills", "Best projects", "Resume / CV"],
    }),
  },
  {
    id: "identity",
    keywords: ["edith", "who are you", "your name", "what are you"],
    respond: () => ({
      text: "I'm **Edith** — part portfolio guide, part secret weapon. Ask nicely and I'll spill everything about Swaraj's **.NET stack**, **experience**, **projects**, and **certifications**.",
      suggestions: ["About Swaraj", "Current role", ".NET skills", "Best projects"],
    }),
  },
  {
    id: "senwell",
    keywords: [
      "senwell",
      "current",
      "present",
      "working now",
      "current role",
      "current job",
      "current company",
      "tnr",
      "fareworks",
      "latest role",
      "where do you work",
      "where does he work",
    ],
    respond: () => {
      const current = experiences[0];
      return {
        text: `Swaraj currently works as a **${current.role}** at **${current.company}** (${current.date}) in Pune.\n\n${current.desc}\n\n**Stack:** ${current.skills.join(", ")}`,
        actions: [{ label: "View Experience", type: "scroll", target: "experience" }],
        suggestions: ["Total experience", ".NET skills", "Best projects"],
      };
    },
  },
  {
    id: "yamoons",
    keywords: ["yamoons", "billing", "ethicus", "minnis"],
    respond: () => {
      const yamoons = experiences.find((e) =>
        e.company.toLowerCase().includes("yamoons")
      );
      return {
        text: `At **${yamoons.company}** (${yamoons.date}), Swaraj worked as a **${yamoons.role}**.\n\n${yamoons.desc}`,
        actions: [{ label: "View Experience", type: "scroll", target: "experience" }],
        suggestions: ["Current role", "Total experience", "Skills"],
      };
    },
  },
  {
    id: "isoft",
    keywords: ["i-soft", "isoft", "i soft"],
    respond: () => ({
      text: "Swaraj held three roles at **I-Soft Software Solution**:\n• **Full Stack Developer Intern** (Aug 2024 – Jan 2025) — C#, ASP.NET Core, EF Core, SQL Server\n• **JavaScript Developer** (Mar 2024 – Apr 2024) — Performance & cross-platform UI\n• **Frontend Developer** (Jan 2023 – Mar 2023) — Responsive web apps, SEO & accessibility",
      actions: [{ label: "View Experience", type: "scroll", target: "experience" }],
      suggestions: ["Current role", "Total experience"],
    }),
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "download cv", "pdf", "biodata"],
    respond: () => ({
      text: "You can view or download Swaraj's latest resume directly from Google Drive using the button below.",
      actions: [
        { label: "Download CV", type: "external", url: CV_URL },
        { label: "Copy Email", type: "copy", value: EMAIL },
      ],
      suggestions: ["Total experience", "Current role", "How to contact?"],
    }),
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "mail",
      "hire",
      "hiring",
      "reach",
      "linkedin",
      "github",
      "instagram",
      "location",
      "city",
      "pune",
      "available",
      "open to work",
      "connect",
      "phone",
    ],
    respond: () => ({
      text: `You can reach Swaraj directly:\n• **Email:** ${EMAIL}\n• **Location:** Pune, Maharashtra, India\n• **GitHub & LinkedIn:** Quick links below\n\nHe's happy to connect about **.NET Developer** opportunities, collaborations, or project inquiries.`,
      actions: [
        { label: "Copy Email", type: "copy", value: EMAIL },
        { label: "Contact Section", type: "scroll", target: "contact" },
        { label: "LinkedIn", type: "external", url: getSocialUrl("LinkedIn") },
        { label: "GitHub", type: "external", url: getSocialUrl("GitHub") },
      ],
      suggestions: ["Resume / CV", "Current role", "Best projects"],
    }),
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "exp",
      "years",
      "how many years",
      "total experience",
      "career",
      "internship",
      "intern",
      "work history",
      "companies",
      "background",
    ],
    respond: () => ({
      text: `Swaraj has **2+ years of experience** across work, internships, and training:\n• **Senwell Solutions** — Software Developer Trainee (Sep 2026 – Present)\n• **Yamoons Software** — .Net Developer Intern (Jul 2025 – Jul 2026)\n• **Profound Edutech** — .NET Core & MERN Training (Mar – Jul 2025)\n• **I-Soft Software Solution** — 3 roles across Frontend, JS & Full-Stack (2023 – 2025)`,
      actions: [{ label: "View Timeline", type: "scroll", target: "experience" }],
      suggestions: ["Current role", ".NET skills", "Resume / CV"],
    }),
  },
  {
    id: "dotnet",
    keywords: [".net", "dotnet", "asp.net", "c#", "csharp", "signalr", "entity framework", "microservices", "azure", "linq", "web api"],
    respond: () => ({
      text: `Swaraj specializes in **.NET development**:\n• **Backend:** ${listSkillNames("Backend")}\n• **Databases:** ${listSkillNames("Databases")}\n• **Enterprise Tools:** Azure DevOps, Visual Studio, SSMS, Swagger, Docker, Postman\n\nHe actively works with **C#, ASP.NET Core, SQL Server, React & Angular** in a microservices setup at Senwell Solutions.`,
      actions: [{ label: "View All Skills", type: "scroll", target: "skills" }],
      suggestions: ["Current role", "Best projects", "Education"],
    }),
  },
  {
    id: "skills",
    keywords: ["skill", "skills", "tech", "stack", "technology", "technologies", "tools", "database", "databases", "frontend", "backend", "languages"],
    respond: () => ({
      text: `Here is Swaraj's technical stack:\n• **Backend:** ${listSkillNames("Backend")}\n• **Frontend:** ${listSkillNames("Frontend")}\n• **Databases:** ${listSkillNames("Databases")}\n• **Tools:** ${listSkillNames("Tools")}`,
      actions: [{ label: "View Skills Section", type: "scroll", target: "skills" }],
      suggestions: [".NET skills", "Best projects", "Current role"],
    }),
  },
  {
    id: "projects",
    keywords: ["project", "projects", "portfolio", "built", "work", "best project", "github repo", "demo", "showcase"],
    respond: () => {
      const top = projects.slice(0, 4);
      const summary = top
        .map((p) => `• **${p.title}** — ${p.tags.slice(0, 3).join(", ")}`)
        .join("\n");
      return {
        text: `Swaraj has **${projects.length} featured projects**. Some highlights:\n${summary}\n\nHis flagship **.NET 9** project is **Relay** — a multi-tenant B2B helpdesk & SLA management platform with SignalR, Hangfire, and React + TypeScript.`,
        actions: [{ label: "Explore Projects", type: "scroll", target: "projects" }],
        suggestions: ["Tell me about Relay", "Tell me about Swario", "How to contact?"],
      };
    },
  },
  {
    id: "education",
    keywords: [
      "education",
      "college",
      "university",
      "degree",
      "btech",
      "b.tech",
      "study",
      "studied",
      "school",
      "agce",
      "satara",
      "wai",
      "cgpa",
      "grade",
      "marks",
      "hsc",
      "ssc",
    ],
    respond: () => {
      const list = education
        .map((e) => `• **${e.degree}** — ${e.school} (${e.date}, **${e.grade}**)`)
        .join("\n");
      return {
        text: `Here is Swaraj's academic background:\n${list}`,
        actions: [{ label: "View Education", type: "scroll", target: "education" }],
        suggestions: ["Certifications", "Total experience", ".NET skills"],
      };
    },
  },
  {
    id: "certifications",
    keywords: ["certification", "certifications", "certificate", "certificates", "course", "courses", "coursera", "udemy", "nptel", "cloud computing", "machine learning", "ux", "figma"],
    respond: () => ({
      text: "Swaraj holds **9 recognized certifications**, including:\n• Cloud Computing (**NPTEL**)\n• Machine Learning, Web Dev, JavaScript, UX Design & Figma (**Coursera**)\n• React, Tailwind CSS & JavaScript (**Udemy**)",
      actions: [{ label: "Open Certifications", type: "route", target: "/certifications" }],
      suggestions: ["Education", ".NET skills", "Resume / CV"],
    }),
  },
  {
    id: "about",
    keywords: ["about", "who", "swaraj", "introduce", "intro", "bio", "summary", "tell me about", "yourself", "role"],
    respond: () => ({
      text: "**Swaraj Phalke** is a **.NET Developer** with **2+ years of experience** building scalable web applications.\n\nHe is currently a **Software Developer Trainee at Senwell Solutions Pvt. Ltd.**, contributing to enterprise mobility and airline applications (**TnR** and **FareWorks**) for US-based clients using **C#, ASP.NET Core, React, Angular, SQL Server, and MySQL**.",
      actions: [
        { label: "Download CV", type: "external", url: CV_URL },
        { label: "View Experience", type: "scroll", target: "experience" },
      ],
      suggestions: ["Current role", ".NET skills", "Best projects", "How to contact?"],
    }),
  },
];

export const getAssistantReply = (rawInput) => {
  const input = rawInput.trim().toLowerCase();
  if (!input) {
    return {
      text: "Ask me anything about Swaraj's experience, .NET skills, projects, education, or how to get in touch!",
      suggestions: ["About Swaraj", "Current role", ".NET skills", "Best projects"],
    };
  }

  // 1. Check if the user asked about a specific project
  const matchedProject = findMatchingProject(input);
  if (matchedProject) {
    return {
      text: `**${matchedProject.title}**\n\n${matchedProject.description}\n\n**Tech:** ${matchedProject.tags.join(", ")}`,
      actions: [
        { label: "Live Demo", type: "external", url: matchedProject.webapp },
        { label: "View Code", type: "external", url: matchedProject.github },
        { label: "All Projects", type: "scroll", target: "projects" },
      ],
      suggestions: ["Best projects", ".NET skills", "How to contact?"],
    };
  }

  // 2. Score keyword rules
  let bestRule = null;
  let bestScore = 0;
  const words = input.split(/[^a-z0-9#+.]+/).filter(Boolean);

  for (const rule of RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (rule.exactOnly) {
        if (input === kw || words.includes(kw)) score += 3;
      } else if (kw.includes(" ")) {
        if (input.includes(kw)) score += 4;
      } else if (words.includes(kw)) {
        score += 3;
      } else if (kw.length >= 4 && input.includes(kw)) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore >= 2) {
    return bestRule.respond();
  }

  // 3. Check if the user asked about a specific skill
  const matchedSkills = findSpecificSkill(input);
  if (matchedSkills.length > 0) {
    const names = matchedSkills.map((s) => `**${s.name}** (${s.category})`).join(", ");
    return {
      text: `Yes! Swaraj works with ${names}.`,
      actions: [{ label: "View All Skills", type: "scroll", target: "skills" }],
      suggestions: [".NET skills", "Best projects", "Current role"],
    };
  }

  // 4. Helpful fallback
  return {
    text: "I only answer questions about **Swaraj Phalke's portfolio** (experience, .NET skills, projects, education, certifications, and contact info). Try picking one of these topics:",
    suggestions: ["About Swaraj", "Current role", ".NET skills", "Best projects", "How to contact?"],
  };
};
