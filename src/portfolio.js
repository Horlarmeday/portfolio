import futaLogo from "./assets/images/futalogo.png";
import atixLogo from "./assets/images/atix.png";
import boromeLogo from "./assets/images/borolle.png";
import zebullonLogo from "./assets/images/zebullonlogo1.png";
import centrifugeLogo from "./assets/images/centrifugelogo.png";
import shippingImage from "./assets/images/shipping.avif";
import dutiesImage from "./assets/images/duties.webp";
import topclassLogo from "./assets/images/topclasslogo.jpg";
import okraLogo from "./assets/images/okra.png";
import npmLogo from "./assets/images/npm.png";
import typescriptIcon from "devicon/icons/typescript/typescript-plain.svg";
import nodejsIcon from "devicon/icons/nodejs/nodejs-plain.svg";
import nestjsIcon from "devicon/icons/nestjs/nestjs-original.svg";
import expressIcon from "devicon/icons/express/express-original.svg";
import reactIcon from "devicon/icons/react/react-original.svg";
import nextjsIcon from "devicon/icons/nextjs/nextjs-plain.svg";
import vuejsIcon from "devicon/icons/vuejs/vuejs-plain.svg";
import graphqlIcon from "devicon/icons/graphql/graphql-plain.svg";
import postgresqlIcon from "devicon/icons/postgresql/postgresql-plain.svg";
import mysqlIcon from "devicon/icons/mysql/mysql-original.svg";
import mongodbIcon from "devicon/icons/mongodb/mongodb-plain.svg";
import redisIcon from "devicon/icons/redis/redis-plain.svg";
import rabbitmqIcon from "devicon/icons/rabbitmq/rabbitmq-original.svg";
import dockerIcon from "devicon/icons/docker/docker-plain.svg";
import awsIcon from "devicon/icons/amazonwebservices/amazonwebservices-plain.svg";
import linuxIcon from "devicon/icons/linux/linux-plain.svg";
import tailwindIcon from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import shopifyIcon from "@fortawesome/fontawesome-free/svgs/brands/shopify.svg";
import { githubUsername } from "./data/github";

const illustration = {
  animated: true,
};

const greeting = {
  username: "Mahmud Ajao",
  title: "Hi all, I'm Mahmud",
  subTitle:
    "A senior fullstack engineer 🚀 with 10 years of shipping production TypeScript and Node.js systems end to end: servers, web apps, background job pipelines and third-party integrations. I build with Claude Code every day.",
  resumeLink: `${import.meta.env.BASE_URL}resume.pdf`,
  displayGreeting: true,
};

const socialMediaLinks = {
  github: `https://github.com/${githubUsername}`,
  linkedin: "https://www.linkedin.com/in/mahmud-ajao-71b5a0125",
  gmail: "ajaomahmud@gmail.com",
  gitlab: "https://gitlab.com/ajaomahmud",
  stackoverflow: "https://stackoverflow.com/users/10449648/mahmud-ajao",
  twitter: "https://x.com/MahmudAjao1",
  display: true,
};

const skillsSection = {
  title: "What I do",
  subTitle:
    "SENIOR FULLSTACK ENGINEER: TYPESCRIPT & NODE.JS, AGENT TOOLING, BACKGROUND JOBS & INTEGRATIONS",
  skills: [
    "⚡ Ship production TypeScript and Node.js systems end to end: servers, web apps, background job pipelines and third-party integrations",
    "⚡ Design queue-based background processing (BullMQ, RabbitMQ) and idempotent, verified webhooks for payments and logistics",
    "⚡ Build agent tooling with Claude Code: CLAUDE.md invariants, skills, slash commands and scripted multi-phase agent runs",
    "⚡ Engineer for security: multi-tenant isolation, NDPR data protection, KYC/identity APIs and security audits",
  ],
  softwareSkills: [
    { skillName: "TypeScript", icon: typescriptIcon },
    { skillName: "Node.js", icon: nodejsIcon },
    { skillName: "NestJS", icon: nestjsIcon },
    { skillName: "Express", icon: expressIcon },
    { skillName: "React", icon: reactIcon },
    { skillName: "Next.js", icon: nextjsIcon },
    { skillName: "Vue.js", icon: vuejsIcon },
    { skillName: "Tailwind", icon: tailwindIcon },
    { skillName: "GraphQL", icon: graphqlIcon },
    { skillName: "PostgreSQL", icon: postgresqlIcon },
    { skillName: "MySQL", icon: mysqlIcon },
    { skillName: "MongoDB", icon: mongodbIcon },
    { skillName: "Redis", icon: redisIcon },
    { skillName: "RabbitMQ", icon: rabbitmqIcon },
    { skillName: "Docker", icon: dockerIcon },
    { skillName: "AWS", icon: awsIcon },
    { skillName: "Linux", icon: linuxIcon },
    { skillName: "Shopify", icon: shopifyIcon },
  ],
  display: true,
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Federal University of Technology, Akure",
      logo: futaLogo,
      subHeader: "B.Eng. Metallurgical and Materials Engineering",
      duration: "November 2010 - October 2015",
      desc: "Participated in the research of Aluminum hybrid composite.",
    },
  ],
};

const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "Backend", progressPercentage: "90%" },
    { Stack: "Frontend/Design", progressPercentage: "60%" },
    { Stack: "Programming", progressPercentage: "80%" },
  ],
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Senior Fullstack Engineer",
      company: "Brunwig GmbH",
      bannerColor: "#1f3a5f",
      date: "Jun 2023 – Present",
      location: "Austria (Remote)",
      descBullets: [
        "Re-architected a high-traffic Shopify logistics app into a modular SOLID design on MeteorJS, PostgreSQL and AWS, earning Built for Shopify certification, including complex data modelling and query optimisation",
        "Designed queue-based systems for background jobs and data consistency across distributed services, improving reliability under heavy load",
        "Architected a Typesense search layer that improved search relevance and increased qualified leads",
        "Set written documentation standards in Notion for a remote-first team, cutting meeting overhead by 20%",
      ],
    },
    {
      role: "Engineering Team Lead (Part-time Contract)",
      company: "Lybertine",
      bannerColor: "#55198b",
      date: "May 2025 – Jan 2026",
      location: "London, UK (Remote)",
      descBullets: [
        "Led a team of 10 engineers on an event ticketing platform; reviewed pull requests, set code review standards and approved every production release",
        "Owned the wallet and payments domain (Stripe), including webhook handling and daily reconciliation of wallet and payment transactions",
        "Owned the booking backend and infrastructure (Express, MySQL, Railway), making architecture and tooling decisions for the platform",
      ],
    },
    {
      role: "Founder & Engineer",
      company: "Prismaspark Dynamics",
      bannerColor: "#6c63ff",
      date: "2024 – Present",
      location: "Abuja, Nigeria",
      descBullets: [
        "Built and deployed a hospital management and medical records system for a specialist hospital: 11 modules including billing, dialysis and ICU, used daily by staff across all 11 departments; owned requirements, architecture, deployment and training",
        "Designed for NDPR compliance on patient records; the finance module's assistant is deterministic-first and keeps patient data out of LLM calls",
        "Leading a zero-downtime frontend migration of the live system (Vue 2 to Vue 3, Bootstrap-Vue to Tailwind) behind per-hospital feature flags",
        "Built Venda, a WhatsApp-native CRM (NestJS API, React Router 7 dashboard, Astro site, admin panel) with Monnify and Opay payments",
      ],
    },
    {
      role: "Backend Developer & Scrum Lead",
      company: "Atix Labs",
      companylogo: atixLogo,
      date: "May 2021 – Jun 2023",
      location: "Argentina (Remote)",
      descBullets: [
        "Built multi-tenant SaaS features with data isolation and high availability for concurrent merchant operations",
        "Cut API response latency from 2s to 500ms through fast diagnosis and resolution of production issues",
        "Built Shopify apps (DHL Shipping, Duty/Tax Calculator) in TypeScript, reducing production runtime errors by 90%",
        "Ran sprint planning, ceremonies and retrospectives as Scrum Lead",
      ],
    },
    {
      role: "Software Engineer",
      company: "Borome Limited",
      companylogo: boromeLogo,
      date: "Feb 2019 – May 2021",
      location: "Nigeria",
      descBullets: [
        "Eliminated a double-debit bug in loan repayments by adding idempotency keys to all payment webhooks, sharply reducing refund requests",
        "Improved request delivery time by 80% by moving compute-heavy work to asynchronous processing on RabbitMQ",
        "Built Node.js and PostgreSQL services and deployed and ran them on AWS",
      ],
    },
    {
      role: "Software Engineer",
      company: "Zebullon Developers",
      companylogo: zebullonLogo,
      date: "July 2018 – February 2019",
      desc: "Led a team of 5 developers building solutions that help businesses grow.",
    },
    {
      role: "Web Developer",
      company: "Centrifuge IT",
      companylogo: centrifugeLogo,
      date: "May 2016 – June 2018",
      desc: "Built technology solutions for businesses across manufacturing, finance, government, engineering, and oil and gas.",
    },
  ],
};

const openSource = {
  githubUserName: githubUsername,
  showGithubProfile: false,
  display: true,
};

const bigProjects = {
  title: "Selected Work",
  subtitle: "PRODUCTION SYSTEMS AND AGENT TOOLING I HAVE DESIGNED AND SHIPPED",
  projects: [
    {
      projectName: "Hospital Management & Medical Records System",
      projectDesc:
        "11 modules including billing, dialysis and ICU, used daily across all 11 departments of a specialist hospital. Designed for NDPR compliance, now migrating live from Vue 2 to Vue 3 with zero downtime behind per-hospital feature flags.",
      stack: ["Vue 3", "Tailwind CSS", "Feature flags"],
    },
    {
      projectName: "Claude Code Build Orchestrator",
      projectDesc:
        "A typed TypeScript orchestrator that drives Claude Code phase by phase through the build of a hospital finance module. Domain invariants live in CLAUDE.md, each phase loads its own skill, fix loops are bounded and guardrail scripts check every phase.",
      stack: [
        "TypeScript",
        "Claude Code",
        "NestJS",
        "React",
        "PostgreSQL",
        "Redis",
      ],
    },
    {
      projectName: "Venda",
      projectDesc:
        "A WhatsApp-native CRM with an API, dashboard, marketing site and admin panel, taking payments through Monnify and Opay.",
      stack: ["NestJS", "React Router 7", "Astro"],
    },
    {
      projectName: "Agent-Run Security Audit",
      projectDesc:
        "A production security audit of a multi-tenant NestJS/React monorepo, split into four Claude Code slash commands (attack-surface map, tooling, findings, fix PR), with tenant data isolation as the top-priority risk.",
      stack: ["Claude Code", "NestJS", "React"],
    },
    {
      image: shippingImage,
      projectName: "DHL Shipping App",
      projectDesc:
        "A Shopify app for creating DHL international shipping labels.",
      stack: ["TypeScript", "Shopify"],
      footerLink: [
        { name: "Check out", url: "https://apps.shopify.com/dhl-shipping" },
      ],
    },
    {
      image: dutiesImage,
      projectName: "Duty and Tax Calculator",
      projectDesc:
        "A Shopify app that calculates duties and taxes for international shipments.",
      stack: ["TypeScript", "Shopify"],
      footerLink: [
        {
          name: "Check out",
          url: "https://apps.shopify.com/duty-and-tax-calculator",
        },
      ],
    },
    {
      image: topclassLogo,
      projectName: "Topclass Power Limited",
      projectDesc:
        "A sales and office management system to help facilitate the company's activities.",
      footerLink: [
        { name: "Visit Website", url: "https://www.topclassng.com" },
      ],
    },
  ],
  display: true,
};

const achievementSection = {
  title: "Achievements 🏆",
  subtitle:
    "Certifications, open-source packages and other things I have shipped.",
  achievementsCards: [
    {
      title: "Built for Shopify",
      subtitle:
        "Built for Shopify certification for a production logistics app at Brunwig GmbH.",
      footerLink: [
        {
          name: "About the program",
          url: "https://shopify.dev/docs/apps/launch/built-for-shopify",
        },
      ],
    },
    {
      title: "Okra PHP",
      subtitle: "okra-php is a PHP library for Okra core products.",
      image: okraLogo,
      footerLink: [
        {
          name: "Check out",
          url: "https://packagist.org/packages/horlarmeday/okra-php",
        },
      ],
    },
    {
      title: "make-express-app",
      subtitle: "A CLI to bootstrap well-structured Express projects.",
      image: npmLogo,
      footerLink: [
        {
          name: "Check out",
          url: "https://www.npmjs.com/package/make-express-app",
        },
      ],
    },
  ],
  display: true,
};

const contactInfo = {
  title: "Contact Me ☎️",
  subtitle:
    "Discuss a project or just want to say hi? My inbox is open for all.",
  number: "+234 703 512 0699",
  emailAddress: "ajaomahmud@gmail.com",
  location: "Abuja, Nigeria (UTC+1)",
};

export {
  illustration,
  greeting,
  socialMediaLinks,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  contactInfo,
};
