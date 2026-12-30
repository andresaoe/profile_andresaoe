export type LinkItem = { label: string; href: string }

export type LanguageItem = { name: string; level: string }

export type StudyBadge = {
  src: string
  alt: string
  howToEarn: string
  href?: string
  frame?: 'gold' | 'purple' | 'blue'
}

export type StudyDiploma = {
  title: string
  description: string
}

export type StudyItem = {
  title: string
  place: string
  period: string
  description?: string[]
  bullets?: string[]
  details?: string | string[]
  badges?: StudyBadge[]
  diploma?: StudyDiploma
}

export type ExperienceItem = {
  role: string
  company?: string
  period: string
  details?: string[]
  summary?: string
}

export type ProjectItem = { name: string; description: string; href?: string; tags?: string[] }

export type Profile = {
  name: string
  role: string
  location: string
  avatar: { src: string; alt: string }
  summary: string
  languages: LanguageItem[]
  links: LinkItem[]
  studies: StudyItem[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
}

export type SimpleIconSpec = { slug: string; darkModeColor?: string; size?: number }

const preferJsdelivrSlugs = new Set(['openai', 'anthropic', 'githubcopilot', 'googlegemini'])

export function simpleIconFallbackSrc(slug: string) {
  return `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${slug}.svg`
}

export function simpleIconSrc({ slug, darkModeColor, size = 16 }: SimpleIconSpec) {
  if (preferJsdelivrSlugs.has(slug) && !darkModeColor) {
    return simpleIconFallbackSrc(slug)
  }
  const base = `https://cdn.simpleicons.org/${slug}`
  const colored = darkModeColor ? `${base}/_/${darkModeColor}` : base
  return `${colored}?viewbox=auto&size=${size}`
}

export const traeAiIconSrc = 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/trae.svg'

export const simpleIconByName: Record<string, SimpleIconSpec> = {
  React: { slug: 'react' },
  TypeScript: { slug: 'typescript' },
  'Tailwind CSS': { slug: 'tailwindcss' },
  Vite: { slug: 'vite' },
  Supabase: { slug: 'supabase' },
  Git: { slug: 'git' },
  HTML: { slug: 'html5' },
  CSS: { slug: 'css3' },
  JavaScript: { slug: 'javascript' },
  PHP: { slug: 'php' },
  SQL: { slug: 'postgresql' },
  'Next.js': { slug: 'nextdotjs', darkModeColor: 'fff' },
  Sass: { slug: 'sass' },
  Bootstrap: { slug: 'bootstrap' },
  jQuery: { slug: 'jquery' },
  'Node.js': { slug: 'nodedotjs' },
  Express: { slug: 'express', darkModeColor: 'fff' },
  'REST APIs': { slug: 'openapiinitiative' },
  GraphQL: { slug: 'graphql' },
  PostgreSQL: { slug: 'postgresql' },
  MySQL: { slug: 'mysql' },
  MongoDB: { slug: 'mongodb' },
  SQLite: { slug: 'sqlite' },
  Vercel: { slug: 'vercel', darkModeColor: 'fff' },
  Netlify: { slug: 'netlify' },
  Docker: { slug: 'docker' },
  'GitHub Actions': { slug: 'githubactions' },
  Nginx: { slug: 'nginx' },
  Apache: { slug: 'apache' },
  'CI/CD': { slug: 'jenkins' },
  ChatGPT: { slug: 'openai' },
  Claude: { slug: 'anthropic' },
  'GitHub Copilot': { slug: 'githubcopilot' },
  Gemini: { slug: 'googlegemini' },
  Perplexity: { slug: 'perplexity' },
  Cursor: { slug: 'cursor' },
  'Android Studio': { slug: 'androidstudio' },
  'NetBeans IDE': { slug: 'apachenetbeanside' },
  Xcode: { slug: 'xcode' },
  Flutter: { slug: 'flutter' },
  Dart: { slug: 'dart' },
  Kotlin: { slug: 'kotlin' },
  Swift: { slug: 'swift' },
  'React Native': { slug: 'react' },
  Expo: { slug: 'expo' },
  Firebase: { slug: 'firebase' },
  Gradle: { slug: 'gradle' },
  GitHub: { slug: 'github', darkModeColor: 'fff' },
  'VS Code': { slug: 'visualstudiocode' },
  Python: { slug: 'python' },
  AWS: { slug: 'amazonaws' },
  Cisco: { slug: 'cisco' },
  'Google Cloud': { slug: 'googlecloud' },
  Postman: { slug: 'postman' },
  Figma: { slug: 'figma' },
  ESLint: { slug: 'eslint' },
  Prettier: { slug: 'prettier' },
  Jest: { slug: 'jest' },
  Vitest: { slug: 'vitest' },
  Cypress: { slug: 'cypress', darkModeColor: 'fff' },
  Playwright: { slug: 'playwright' },
  npm: { slug: 'npm' },
  pnpm: { slug: 'pnpm' },
  Yarn: { slug: 'yarn' },
  WordPress: { slug: 'wordpress' },
  cPanel: { slug: 'cpanel' },
  Windows: { slug: 'windows' },
  Linux: { slug: 'linux' },
  macOS: { slug: 'apple' },
  Android: { slug: 'android' },
  LinkedIn: { slug: 'linkedin' },
  'Sublime Text': { slug: 'sublimetext' },
  Azure: { slug: 'microsoftazure' },
  Blogger: { slug: 'blogger' },
  Gmail: { slug: 'gmail' },
  Outlook: { slug: 'microsoftoutlook' },
  Yahoo: { slug: 'yahoo' },
}

export const modernTech = [
  {
    name: 'React',
    icon: simpleIconByName.React,
  },
  {
    name: 'TypeScript',
    icon: simpleIconByName.TypeScript,
  },
  {
    name: 'Tailwind CSS',
    icon: simpleIconByName['Tailwind CSS'],
  },
  {
    name: 'Vite',
    icon: simpleIconByName.Vite,
  },
  {
    name: 'Supabase',
    icon: simpleIconByName.Supabase,
  },
  {
    name: 'Git',
    icon: simpleIconByName.Git,
  },
  {
    name: 'GitHub',
    icon: simpleIconByName.GitHub,
  },
  {
    name: 'Vercel',
    icon: simpleIconByName.Vercel,
  },
] as const

export const skillGroups = [
  {
    title: 'Lenguajes',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Sass', 'Bootstrap', 'jQuery'],
  },
  {
    title: 'Backend y APIs',
    items: ['Node.js', 'Express', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Bases de datos',
    items: ['Supabase', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Cloud, despliegue y DevOps',
    items: [
      'AWS',
      'Azure',
      'Google Cloud',
      'EC2',
      'S3',
      'Lambda',
      'IAM',
      'App Service',
      'Azure Functions',
      'Azure Storage',
      'Entra ID',
      'Cloud Run',
      'Vercel',
      'Netlify',
      'Docker',
      'GitHub Actions',
      'Nginx',
      'Apache',
      'CI/CD',
    ],
  },
  {
    title: 'Asistentes de desarrollo con IA',
    items: ['Trae AI', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Gemini', 'Perplexity', 'Cursor'],
  },
  {
    title: 'Desarrollo móvil',
    items: [
      'Android Studio',
      'NetBeans IDE',
      'Xcode',
      'Flutter',
      'Dart',
      'Kotlin',
      'Swift',
      'React Native',
      'Expo',
      'Firebase',
      'Gradle',
    ],
  },
  {
    title: 'Herramientas de desarrollo y colaboración',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Trae IDE',
      'Sublime Text',
      'Postman',
      'Figma',
      'npm',
      'pnpm',
      'Yarn',
      'WordPress',
      'cPanel',
    ],
  },
  {
    title: 'Pruebas y calidad',
    items: ['ESLint', 'Prettier', 'Jest', 'Vitest', 'Cypress', 'Playwright'],
  },
  {
    title: 'Redes y sistemas',
    items: ['Windows', 'Linux', 'macOS', 'Android', 'Cisco', 'LAN/WAN'],
  },
] as const

export const profile: Profile = {
  name: 'Andres Osorio',
  role: 'Desarrollador web Full Stack y profesional de TI',
  location: 'Colombia',
  avatar: {
    src: '/avatar.jpg',
    alt: 'Foto de perfil de Andres Osorio',
  },
  summary:
    'Desde 2009 trabajo de manera independiente en el diseño, desarrollo y mantenimiento de soluciones web. A lo largo de este recorrido he participado en la evolución de proyectos, desde entender sus necesidades hasta construir interfaces, integrar funcionalidades y mantener aplicaciones existentes. Complemento la experiencia práctica con formación continua en sistemas de información, redes y tecnologías cloud, y procuro elegir herramientas y enfoques que respondan a los objetivos y al contexto de cada producto. Busco que cada entrega sea clara, mantenible y útil, y responda a las prioridades reales del proyecto, con comunicación clara, alcance realista y foco en la calidad.',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'English', level: 'Intermedio' },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/andresaoe' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andresaoe' },
  ],
  studies: [
    {
      title: 'Tecnología en Sistemas de Información',
      place: 'Institución Universitaria Antonio José Camacho',
      period: '2009–Actualidad',
      description: [
        'Formación en desarrollo de software, análisis de sistemas, bases de datos, redes y gestión de soluciones tecnológicas.',
        'Enfoque en construir y mantener sistemas útiles, colaborar con equipos y resolver necesidades técnicas con criterio y responsabilidad.',
      ],
      bullets: [
        'Desarrollo y mantenimiento de aplicaciones web y móviles.',
        'Diseño y consulta de bases de datos.',
        'Fundamentos de redes, sistemas y seguridad.',
        'Análisis de requerimientos y resolución de problemas.',
      ],
      details: ['Énfasis en Desarrollo Web y Móviles'],
      diploma: {
        title: 'Diplomado en redes Cisco CCNA',
        description:
          'Formación en fundamentos de redes Cisco: direccionamiento IP, subnetting, enrutamiento, conmutación, protocolos y conceptos básicos de seguridad. Incluye conocimientos para comprender y diagnosticar escenarios de redes LAN y WAN.',
      },
      badges: [
        {
          src: 'https://images.credly.com/images/f4ccdba9-dd65-4349-baad-8f05df116443/CCNASRWE__1_.png',
          alt: 'Insignia CCNA: Switching, Routing & Wireless Essentials',
          howToEarn:
            'Insignia de Cisco por completar “Switching, Routing, and Wireless Essentials”, con actividades y laboratorios de redes.',
          href: 'https://www.credly.com/org/cisco/badge/ccna-switching-routing-and-wireless-essentials.1',
        },
        {
          src: 'https://developers.google.com/profile/badges/community/gdg/chapter/badge.svg',
          alt: 'Google Developer Groups (GDG) Cali',
          howToEarn: 'Unirte a un Google Developer Group (por ejemplo, GDG Cali).',
          href: 'https://gdg.community.dev/gdg-cali/',
        },
      ],
    },
    {
      title: 'Cursos',
      place: 'Platzi / NetAcad / Microsoft Learn',
      period: '2023–2025',
      details: [
        '2025 · Curso de Lovable AI para crear páginas web (Platzi).',
        '2024 · Curso de Fundamentos de Python (NetAcad).',
        '2024 · Curso de Redes en Cisco Packet Tracer (NetAcad).',
        '2023 · Curso de Servicios en la nube de Azure (Microsoft Learn).',
        '2023 · Curso de programación básica (Platzi).',
      ],
    },
  ],
  experience: [
    {
      role: 'Freelance / Independiente',
      period: '2009-Actualidad',
      summary:
        'Desde 2009 trabajo de forma independiente en diseño, desarrollo y mantenimiento de soluciones web. Mi experiencia abarca interfaces frontend, lógica backend, integración de APIs, bases de datos y publicación de sitios y aplicaciones. Complemento el trabajo práctico con formación continua en desarrollo moderno, servicios cloud, redes y seguridad. Puedo incorporarme a distintas etapas del ciclo de vida de un producto, entender sus requerimientos y elegir herramientas acordes con el alcance, el equipo y las necesidades del negocio.',
    },
  ],
  projects: [
    {
      name: 'Control de Nómina by @andresaoe',
      description:
        'Aplicación web de gestión de nómina con panel para consultar y organizar información de pagos y períodos laborales.',
      href: 'https://github.com/andresaoe/nomina_andresaoe',
      tags: ['React', 'TypeScript', 'Supabase', 'Vercel'],
    },
    {
      name: 'Control de Nómina: andresaoe',
      description:
        'Panel personal para registrar jornadas, horas y recargos, calcular valores de nómina y consultar reportes.',
      href: 'https://github.com/andresaoe/mi-jornada-calculada',
      tags: ['Tailwind', 'UI', 'Lovable AI', 'Google dev'],
    },
  ],
}
