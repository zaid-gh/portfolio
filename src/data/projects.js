const projects = [
  {
    slug: "spine-concepts",
    name: "Spine Concepts",
    tagline:
      "Corporate web app in production for a medical spine brand. Modular React frontend with a lightweight Node/Express backend for contact and email delivery.",
    stack: ["React", "Node.js", "Express", "Render", "Tailwind", "Resend"],
    bullets: [
      "Modular React architecture (pages/components) with a consistent UI system",
      "Node/Express backend handling contact forms and transactional email via Resend",
      "Secure configuration using environment variables (API keys and secrets)",
      "Production deployment on Render with a stable build and delivery pipeline",
    ],
    highlights: [
      { label: "Role", value: "Full-stack (architecture + implementation)" },
      { label: "Scope", value: "Corporate site + contact/email flow" },
      {
        label: "Focus",
        value: "Maintainability, HTTP flow, production delivery",
      },
    ],
    evidence: [
      {
        type: "video",
        src: "/video/spine-home-page.webm",
        poster: null,
        caption: "Landing page overview — layout and responsive UI system.",
      },
      {
        type: "video",
        src: "/video/spine-nav.webm",
        poster: null,
        caption: "Navigation flow across core sections.",
      },
      {
        type: "video",
        src: "/video/spine-contact-email.webm",
        poster: null,
        caption:
          "Contact flow — form submission triggering transactional email via Node/Express and Resend.",
      },
      {
        type: "image",
        src: "/img/spine-github.webp",
        caption:
          "Repository structure showing modular frontend organization and backend separation.",
      },
      {
        type: "image",
        src: "/img/spine-deploy.webp",
        caption:
          "Render deployment logs — production build and deploy process.",
      },
      {
        type: "image",
        src: "/img/spine-render-env.webp",
        caption: "Production environment variables on Render (secrets hidden).",
      },
    ],
    links: {
      github: "https://github.com/zaid-gh/spine-concepts-website",
      live: "https://www.spine-concepts.com/",
    },
  },

  {
    slug: "sportcare",
    name: "Sportcare",
    tagline:
      "WordPress site in production with a technical catalog and protected downloads.",
    stack: ["WordPress", "PHP", "ACF", "MySQL", "CF7"],
    bullets: [
      "Built a resource library with CPT + ACF (structured downloads + metadata)",
      "Custom shortcodes/snippets for filtering and UI components",
      "Email verification flow + lead logging into a database table",
    ],
    evidence: [
      {
        type: "image",
        src: "/img/sportcare-resources.webp",
        caption:
          "Public resources library built with CPT + ACF and custom filtering UI.",
      },
      {
        type: "image",
        src: "/img/sportcare-email-verification-form.webp",
        caption:
          "Email-gated form used to request access to protected downloads.",
      },
      {
        type: "image",
        src: "/img/sportcare-email-verification.webp",
        caption:
          "Email verification step required before unlocking protected content.",
      },
      {
        type: "image",
        src: "/img/sportcare-acf-model.webp",
        caption:
          "Custom Post Type and ACF field groups used to model technical resources.",
      },
    ],
    links: {
      github: null,
      live: "https://www.sportcare.site/",
    },
  },
];

function getAllProjects() {
  return projects;
}

function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

module.exports = { getAllProjects, getProjectBySlug };
