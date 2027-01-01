// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import sassLogo from "./assets/tech_logo/sass.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import visualstudioLogo from "./assets/tech_logo/visualstudio.png";
import renderLogo from "./assets/tech_logo/render.png";
import aspnetcoreLogo from "./assets/tech_logo/aspnetcore.png";
import aspnetmvcLogo from "./assets/tech_logo/aspnetmvc.png";
import entityframeworkLogo from "./assets/tech_logo/entityframework.png";
import signalrLogo from "./assets/tech_logo/signalr.png";
import restapiLogo from "./assets/tech_logo/restapi.png";
import jwtLogo from "./assets/tech_logo/jwt.png";
import sqlserverLogo from "./assets/tech_logo/sqlserver.png";
import csharpLogo from "./assets/tech_logo/csharp.png";
import postgreLogo from "./assets/tech_logo/postgre.png";
import figmaLogo from "./assets/tech_logo/figma.png";

import { FaAngular, FaDatabase, FaDocker } from "react-icons/fa";
import { SiDotnet, SiSwagger } from "react-icons/si";
import { VscAzureDevops } from "react-icons/vsc";
import { TbFilterCode, TbTopologyStar3 } from "react-icons/tb";

// Experience Section Logo's
import i_soft from "./assets/company_logo/i-soft.png";
import profound from "./assets/company_logo/profound.png";
import yamoons from "./assets/company_logo/yamoons.png";
import senwell from "./assets/company_logo/senwell.jpg";

// Education Section Logo's
import agceLogo from "./assets/education_logo/agce_logo.png";
import kvmLogo from "./assets/education_logo/kvm_logo.png";
import stLogo from "./assets/education_logo/st_logo.png";

// Project Section Logo's
import coderevLogo from "./assets/work_logo/code_reviewer.png";
import geminiLogo from "./assets/work_logo/gemini.png";
import forecastLogo from "./assets/work_logo/forecast.png";
import lotteryLogo from "./assets/work_logo/lottery.png";
import todolistLogo from "./assets/work_logo/todo_list.png";
import notetakerLogo from "./assets/work_logo/note_taker.png";
import swarioLogo from "./assets/work_logo/swario.png";
import relayLogo from "./assets/work_logo/relay.jpg";

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/swarajphalke",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/swaraj-phalke-b5539b220/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/swarajphalke_/",
  },
];

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "SASS", logo: sassLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Angular", icon: FaAngular, color: "#dd0031" },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "C#", logo: csharpLogo },
      { name: "ASP.NET Core", logo: aspnetcoreLogo },
      { name: "ASP.NET Web API", icon: SiDotnet, color: "#512bd4" },
      { name: "ASP.NET MVC", logo: aspnetmvcLogo },
      { name: "Entity Framework", logo: entityframeworkLogo },
      { name: "SignalR", logo: signalrLogo },
      { name: "LINQ", icon: TbFilterCode, color: "#a855f7" },
      { name: "Microservices", icon: TbTopologyStar3, color: "#38bdf8" },
      { name: "REST APIs", logo: restapiLogo },
      { name: "JWT", logo: jwtLogo },
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL Server", logo: sqlserverLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "PostgreSQL", logo: postgreLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
      { name: "SSMS", icon: FaDatabase, color: "#cc2927" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Azure DevOps", icon: VscAzureDevops, color: "#0078d7" },
      { name: "Visual Studio", logo: visualstudioLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Swagger", icon: SiSwagger, color: "#85ea2d" },
      { name: "Docker", icon: FaDocker, color: "#2496ed" },
      { name: "Figma", logo: figmaLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Render", logo: renderLogo },
    ],
  },
];

export const experiences = [
  {
    id: 6,
    img: senwell,
    role: "Software Developer Trainee",
    company: "Senwell Solutions Pvt. Ltd.",
    date: "September 2026 - Present",
    desc: "Contributing to enterprise apps TnR and FareWorks for US-based mobility and airline clients. Building full-stack features with C#, ASP.NET Core, React.js, Angular, SQL Server, and MySQL in a microservices environment using Azure DevOps and VDI.",
    skills: [
      "C#",
      "ASP.NET Core",
      "React.js",
      "Angular",
      "SQL Server",
      "MySQL",
      "Microservices",
      "Azure DevOps",
      "VDI",
    ],
  },
  {
    id: 5,
    img: yamoons,
    role: ".Net Developer Intern",
    company: "Yamoons Software",
    date: "July 2025 - July 2026",
    desc: "Built and deployed .NET billing software using HTML and CSS, boosting billing efficiency by 35% and cutting manual errors by 40%. Successfully installed and supported the solution for Ethicus Pose, Minnis Foods, and 5+ other business clients.",
    skills: [
      ".NET",
      "ASP.NET",
      "C#",
      "Billing Softwares",
      "Client Implementation",
    ],
  },
  {
    id: 4,
    img: profound,
    role: ".Net Core Trainee",
    company: "Profound Edutech Private Limited",
    date: "May 2025 - July 2025",
    desc: "Completed ASP.NET Core and .NET Core training, building secure web applications with C#. Gained hands-on experience in MVC architecture, REST APIs, Entity Framework, and SQL Server integration while following modern software coding standards.",
    skills: [
      ".NET Core",
      "ASP.NET Core",
      "C#",
      "MVC Architecture",
      "Entity Framework",
      "REST API Development",
      "SQL Server",
      "Web Application Development",
    ],
  },
  {
    id: 3,
    img: profound,
    role: "MERN Stack Trainee",
    company: "Profound Edutech Private Limited",
    date: "March 2025 - June 2025",
    desc: "Completed a Diploma in MERN Stack, building full-stack web applications with MongoDB, Express.js, React.js, and Node.js. Created responsive UIs and RESTful APIs while applying modern development practices, clean code, and Git version workflows.",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "REST API Development",
      "Frontend Development",
      "Backend Development",
      "Git & Version Control",
    ],
  },
  {
    id: 2,
    img: i_soft,
    role: "Full Stack Developer Intern",
    company: "I-Soft Software Solution",
    date: "August 2024 - January 2025",
    desc: "Contributed to full-stack web applications using C#, ASP.NET Core, JavaScript, HTML, CSS, Bootstrap, Entity Framework Core, and SQL Server. Handled REST API development, CRUD operations, debugging, testing, and responsive UI enhancements daily.",
    skills: [
      "C#",
      "ASP.NET Core",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "REST APIs",
      "Entity Framework Core",
      "SQL Server",
    ],
  },
  {
    id: 1,
    img: i_soft,
    role: "JavaScript Developer",
    company: "I-Soft Software Solution",
    date: "March 2024 - April 2024",
    desc: "Developed interactive, responsive web applications using HTML, CSS, and JavaScript, boosting UI performance by 30%. Refactored code to reduce load times by 25% and collaborated with designers and backend teams for smooth cross-platform delivery.",
    skills: [
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
      "JavaScript",
      "JQuery",
    ],
  },
  {
    id: 0,
    img: i_soft,
    role: "Frontend Developer",
    company: "I-Soft Software Solution",
    date: "January 2023 - March 2023",
    desc: "Built and deployed responsive web applications using HTML, CSS, and JavaScript, boosting UI performance by 30%. Reduced load times by 30% while improving SEO and accessibility, driving a 15% increase in overall website traffic and engagement.",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "Git", "GitHub"],
  },
];

export const education = [
  {
    id: 0,
    img: agceLogo,
    school: "Arvind Gavali College of Engineering, Satara",
    date: "Sept 2021 - Aug 2025",
    grade: "7.00 CGPA",
    desc: "Completed B.Tech in Computer Science and Engineering with a focus on DSA, OOP, DBMS, OS, and Computer Networks, while building projects and joining technical workshops.",
    degree: "B.Tech - Computer Science and Engineering",
  },
  {
    id: 1,
    img: kvmLogo,
    school: "Kisanveer Mahavidyalaya, Wai",
    date: "July 2020 - Aug 2021",
    grade: "79.00%",
    desc: "Completed Class 12 (HSC) in Physics, Chemistry, Mathematics, and Electronics with Computer Science, building a strong base in logical thinking and programming basics.",
    degree: "HSC(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: stLogo,
    school: "St. Thomas Highschool, Wai",
    date: "Apr 2018 - March 2019",
    grade: "59.00%",
    desc: "Completed Class 10 (SSC) in Science with Computer Application, developing early interest in computers, problem solving, and foundational mathematics and science.",
    degree: "SSC(X), Science with Computer Application",
  },
];

export const projects = [
  {
    id: 7,
    title: "Relay — Helpdesk & SLA Platform",
    description:
      "Multi-tenant B2B helpdesk and SLA management platform built with .NET 9 Clean Architecture (ASP.NET Core, EF Core, SQL Server, SignalR, Hangfire) and React 19 + TypeScript. Features tenant isolation, RBAC, real-time ticket updates, automated SLA breach jobs, and JWT refresh token rotation.",
    image: relayLogo,
    tags: [
      ".NET 9",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "SignalR",
      "Hangfire",
      "React + TS",
    ],
    github: "https://github.com/swarajphalke/Relay",
    webapp: "https://relay-seven-black.vercel.app",
  },
  {
    id: 0,
    title: "Swario — Real-Time Chat App",
    description:
      "Swario is a full-stack real-time chat application that enables instant messaging using WebSockets. Built with ASP.NET Core and SignalR on the backend and React (Vite) on the frontend, it delivers seamless communication with features like live message updates, auto-reconnect, join/leave notifications, and message history. Designed with a clean UI and optimized for performance, it showcases how modern real-time systems work under the hood.",
    image: swarioLogo,
    tags: [
      "ASP.NET Core",
      "SignalR",
      "WebSockets",
      "React JS",
      "Vite",
      "JavaScript",
      "C#",
      "Real-Time Systems",
      "Responsive UI",
    ],
    github: "https://github.com/swarajphalke/Swario-Real-Time-Chat",  
    webapp: "https://swario-real-time-chat.vercel.app/",  
  },
  {
    id: 1,
    title: "Code Reviewer",
    description:
      "Code Reviewer is a powerful and user-friendly AI-powered web application that helps developers instantly improve their code. Simply paste your code, and the app provides feedback, highlights bugs, suggests optimizations, and recommends best practices. Its intuitive interface makes it an essential tool for writing cleaner, efficient, and error-free code.",
    image: coderevLogo,
    tags: [
      "Node JS",
      "Express JS",
      "React JS",
      "Framer Motion",
      "REST API",
      "Axios",
      "Tailwind CSS",
      "Responsive Design",
      "OpenAI API",
    ],
    github: "https://github.com/swarajphalke/Code-Reviewer",
    webapp: "https://code-reviewerx.vercel.app/",
  },
  {
    id: 2,
    title: "Gemini Clone - UI",
    description:
      "A Gemini Clone UI built with React and REST APIs to replicate the design and flow of the original app. It features a clean and modern interface with responsive layouts, smooth navigation, and efficient component structure. The focus is on simplicity, usability, and providing a seamless user experience across devices.",
    image: geminiLogo,
    tags: [
      "Node Js",
      "React JS",
      "Tailwind CSS",
      "REST API",
      "Responsive Design",
    ],
    github: "https://github.com/swarajphalke/Gemini-UI-Replica",
    webapp: "https://gemini-ui-replica.vercel.app/",
  },
  {
    id: 3,
    title: "Forecast App",
    description:
      "A weather app built with React and REST APIs, providing real-time weather updates for any location. It offers a clean and responsive interface with dynamic data fetching to ensure accurate forecasts. The app ensures smooth navigation and a seamless user experience across different devices.",
    image: forecastLogo,
    tags: [
      "React JS",
      "REST API",
      "Material UI",
      "Responsive Design",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    github: "https://github.com/swarajphalke/Forecast-App",
    webapp: "https://forecast-appx.vercel.app/",
  },
  {
    id: 4,
    title: "Lottery Simulator",
    description:
      "Developed a dynamic lottery game in React with an engaging and interactive user interface. The project features random number generation, smooth gameplay, and a user-friendly design that ensures accessibility. It provides an enjoyable experience for users while demonstrating core React concepts.",
    image: lotteryLogo,
    tags: ["Node JS", "React JS", "NPM", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/swarajphalke/Lottery-Simulator",
    webapp: "https://lottery-simulatorx.vercel.app/",
  },
  {
    id: 5,
    title: "React Todo App",
    description:
      "A responsive to-do list app built with React for efficient task management. Users can add, edit, and delete tasks with real-time updates. The app features a clean, intuitive interface, ensuring smooth interaction and helping users stay organized across devices.",
    image: todolistLogo,
    tags: ["Node JS", "React JS", "Material UI", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/swarajphalke/React-Todo-App",
    webapp: "https://react-todo-appx.vercel.app/",
  },
  {
    id: 6,
    title: "Note Taker",
    description:
      "A responsive note-taking app built with HTML, CSS, and JavaScript for easy note organization. It features a simple interface, real-time updates, and optional browser storage, allowing users to quickly create, edit, and save notes across sessions.",
    image: notetakerLogo,
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    github: "https://github.com/swarajphalke/Note-Taker",
    webapp: "https://note-takerx.vercel.app/",
  },
];
