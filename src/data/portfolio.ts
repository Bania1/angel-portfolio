import type { Lang } from '../i18n/translations';

export const person = {
  name: 'Angel Eduardo Bauste De Nicolais',
  email: 'denicoangel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/angel-eduardo-bauste-de-nicolais-60b700368',
  github: 'https://github.com/Bania1',
  photo: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/images/angel.jpg`,
};

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface CaseStudy {
  id: 'accelerator' | 'maintenance' | 'nuvlo';
  title: string;
  subtitle: string;
  problem: string;
  contribution: string;
  impact: string[];
  stack: string[];
  repoUrl?: string;
  repoLabel?: string;
}

export interface SecondaryProject {
  title: string;
  description: string;
  stack: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const experienceData: Record<Lang, ExperienceItem[]> = {
  es: [
    {
      role: 'AI & Automation Engineer (Industrial Edge)',
      company: 'Siemens — Digital Industries',
      period: 'Oct 2026 – Actualidad',
      location: 'Tres Cantos, Madrid (Híbrido)',
      highlights: [
        'Incorporación directa tras completar las prácticas en el equipo de Industrial Edge.',
        'Soporte experto en el AI & Robotics Hackathon de Múnich (Oct 2026, Kicks for Edge, 72h): soporte con Inspekto para robótica flexible de GARANT MASCHINEN en líneas de producción de bolsas de papel (2.400 bolsas/min), logrando 32/32 puntos (criterio de éxito 19/20).',
        'Soporte técnico en Industrial Edge + Industrial AI Suite para el equipo de Siemens en inspección visual por IA adaptable a nuevos productos sin necesidad de conocimientos de IA por parte de los operarios.',
        'Creación de demos reutilizables y manuales técnicos que acortan la preparación de demostraciones para clientes, impulsando la integración IT/OT y aplicaciones de IA para la industria.',
      ],
      tags: ['Industrial Edge', 'Industrial AI Suite', 'Inspekto', 'IT/OT', 'Python'],
    },
    {
      role: 'AI & Automation Engineer Intern',
      company: 'Siemens — Digital Industries',
      period: 'Feb 2026 – Oct 2026',
      location: 'Tres Cantos, Madrid',
      highlights: [
        'Liderazgo de una prueba de concepto (POC) con cliente validada en condiciones reales de producción.',
        'Desarrollo de una aplicación de IA para una gran compañía del sector automotriz.',
        'Soporte de preventa y consultoría técnica, integrando arquitecturas edge-to-cloud mediante OPC UA y MQTT y preparando entornos de demostración.',
      ],
      tags: ['Edge-to-Cloud', 'OPC UA', 'MQTT', 'Preventa Técnica', 'Automoción'],
    },
    {
      role: 'Alumno Interno / Colaborador',
      company: 'Cátedra atmira OpenAI y Big Data',
      period: 'Oct 2025 – Jul 2026',
      location: 'Córdoba, España',
      highlights: [
        'Impartición y apoyo en talleres prácticos de Power BI y Databricks.',
        'Colaboración en la organización y soporte técnico de eventos sobre Inteligencia Artificial y Big Data.',
      ],
      tags: ['Databricks', 'Power BI', 'OpenAI', 'Big Data'],
    },
  ],
  en: [
    {
      role: 'AI & Automation Engineer (Industrial Edge)',
      company: 'Siemens — Digital Industries',
      period: 'Oct 2026 – Present',
      location: 'Tres Cantos, Madrid (Hybrid)',
      highlights: [
        'Hired full-time following internship in the Digital Industries Industrial Edge team.',
        'Expert support at the Munich AI & Robotics Hackathon (Oct 2026, Kicks for Edge, 72h): Inspekto support for GARANT MASCHINEN flexible robotics in paper bag production (2,400 bags/min machines), scoring 32/32 points (19/20 success criterion).',
        'Industrial Edge + Industrial AI Suite support for the Siemens team building AI visual inspection adaptable to new products with zero AI skills required from shop-floor operators.',
        'Built reusable demos and manuals that shorten client demo preparation, advancing IT/OT integration and production AI applications.',
      ],
      tags: ['Industrial Edge', 'Industrial AI Suite', 'Inspekto', 'IT/OT', 'Python'],
    },
    {
      role: 'AI & Automation Engineer Intern',
      company: 'Siemens — Digital Industries',
      period: 'Feb 2026 – Oct 2026',
      location: 'Tres Cantos, Madrid',
      highlights: [
        'Led a client Proof of Concept (POC) validated under real production conditions.',
        'Built an industrial AI application for a major automotive company.',
        'Pre-sales and technical consulting across edge-to-cloud architectures (OPC UA, MQTT) and live demo environments.',
      ],
      tags: ['Edge-to-Cloud', 'OPC UA', 'MQTT', 'Pre-sales', 'Automotive'],
    },
    {
      role: 'Internal Student / Collaborator',
      company: 'Cátedra atmira OpenAI y Big Data',
      period: 'Oct 2025 – Jul 2026',
      location: 'Córdoba, Spain',
      highlights: [
        'Delivered and supported hands-on workshops on Power BI and Databricks.',
        'Collaborated on AI and Big Data technical events and applied research initiatives.',
      ],
      tags: ['Databricks', 'Power BI', 'OpenAI', 'Big Data'],
    },
  ],
};

export const educationData: Record<Lang, EducationItem[]> = {
  es: [
    {
      degree: 'Grado en Ingeniería Informática',
      institution: 'Universidad de Córdoba',
      period: '2021 – 2026',
      detail: 'Formación en ingeniería del software, sistemas inteligentes, arquitectura de datos y computación.',
    },
    {
      degree: 'Estancia Internacional (Erasmus)',
      institution: 'Universitatea din Craiova',
      period: '2024 – 2025',
      detail: 'Año académico internacional enfocado en ingeniería informática en entorno multicultural en inglés.',
    },
  ],
  en: [
    {
      degree: 'B.Sc. in Computer Science Engineering',
      institution: 'Universidad de Córdoba',
      period: '2021 – 2026',
      detail: 'Focused on software engineering, intelligent systems, data architecture, and distributed computing.',
    },
    {
      degree: 'International Exchange (Erasmus)',
      institution: 'Universitatea din Craiova',
      period: '2024 – 2025',
      detail: 'Full academic year abroad studying computer science engineering in an international environment.',
    },
  ],
};

export const caseStudiesData: Record<Lang, CaseStudy[]> = {
  es: [
    {
      id: 'accelerator',
      title: 'AI Data Use Case Accelerator',
      subtitle: 'Hackathon Atmira',
      problem:
        'Convertir una necesidad de negocio o dato bruto en una propuesta técnica completa suele requerir días de análisis manual, modelado y documentación antes de validar viabilidad.',
      contribution:
        'Arquitectura en Python bajo el principio 90/10: la IA genera ~90% del trabajo inicial y el ingeniero revisa el 10% crítico, produciendo 8 artefactos estructurados por caso (requisitos MoSCoW, modelo de datos, pipeline, código, tests, diagramas Mermaid, documentación y validación automática).',
      impact: [
        '~90% generado por IA / 10% revisión humana',
        'Propuesta técnica completa en minutos en lugar de días',
        '8 artefactos estandarizados por caso con validación automática',
      ],
      stack: ['Python', 'LLM Orchestration', 'Mermaid', 'Automated Validation'],
      repoUrl: 'https://github.com/alarico97/Hackathon-Atmira',
      repoLabel: 'github.com/alarico97/Hackathon-Atmira',
    },
    {
      id: 'maintenance',
      title: 'Agente DIY de Mantenimiento Predictivo',
      subtitle: 'Cátedra Atmira OpenAI y Big Data',
      problem:
        'Muchas incidencias sencillas en electrodomésticos generan visitas innecesarias de técnicos por falta de diagnóstico guiado, mientras que enviar telemetría a APIs externas encarece la inferencia y expone datos locales.',
      contribution:
        'Agente de diagnóstico de fallos que guía al usuario para resolver incidencias simples sin técnico. Fine-tuning LoRA sobre Qwen 2.5-0.5B y despliegue con Llama 3.2-1B, RAG local sobre Milvus Lite y ejecución en Ollama con observabilidad en Databricks.',
      impact: [
        'Cero coste de inferencia por API externa',
        'Privacidad total: los datos permanecen en el dispositivo',
        'Observabilidad y trazabilidad integrada con Databricks',
      ],
      stack: ['Qwen 2.5-0.5B (LoRA)', 'Llama 3.2-1B', 'Milvus Lite', 'Ollama', 'Databricks'],
    },
    {
      id: 'nuvlo',
      title: 'Nuvlo',
      subtitle: 'Trabajo de Fin de Grado (TFG)',
      problem:
        'Recopilar métricas ágiles de Jira Cloud y elaborar informes de sprint manualmente consume horas recurrentes de ingeniería y gestión con alto riesgo de inconsistencias.',
      contribution:
        'Plataforma full-stack que automatiza la extracción y cálculo de métricas ágiles vía Atlassian OAuth, con caché en Redis, persistencia relacional en PostgreSQL/Prisma y batería completa de tests unitarios, de integración y E2E.',
      impact: [
        'Reporting de sprint reducido de horas a minutos',
        'Integración segura mediante Atlassian OAuth',
        'Cobertura automatizada con Vitest, Supertest y Playwright',
      ],
      stack: ['React / Vite', 'Node / Express', 'PostgreSQL / Prisma', 'Redis', 'Docker', 'Playwright'],
    },
  ],
  en: [
    {
      id: 'accelerator',
      title: 'AI Data Use Case Accelerator',
      subtitle: 'Hackathon Atmira',
      problem:
        'Turning a raw data brief into an actionable technical proposal normally takes days of manual requirements gathering, data modeling, pipeline design, and documentation.',
      contribution:
        'Engineered a Python workflow around the 90/10 principle: AI produces ~90% of the initial technical work while the engineer reviews the critical 10%, generating 8 consistent artifacts per case (MoSCoW requirements, data model, pipeline, code, tests, Mermaid diagrams, docs, and automated validation).',
      impact: [
        '~90% AI-generated / 10% human review',
        'Full technical proposal in minutes instead of days',
        '8 deterministic artifacts per use case with automated checks',
      ],
      stack: ['Python', 'LLM Orchestration', 'Mermaid', 'Automated Validation'],
      repoUrl: 'https://github.com/alarico97/Hackathon-Atmira',
      repoLabel: 'github.com/alarico97/Hackathon-Atmira',
    },
    {
      id: 'maintenance',
      title: 'DIY Predictive Maintenance Agent',
      subtitle: 'Cátedra Atmira OpenAI y Big Data',
      problem:
        'Routine appliance faults frequently trigger costly technician visits when users lack guided diagnostics, while cloud LLM APIs add recurring inference costs and privacy exposure.',
      contribution:
        'Built an appliance fault-diagnosis agent that walks users through resolving simple issues without a technician visit—combining Qwen 2.5-0.5B LoRA fine-tuning, Llama 3.2-1B, Milvus Lite RAG, local Ollama inference, and Databricks observability.',
      impact: [
        'Zero external API inference cost',
        'All diagnostic data remains local on device',
        'End-to-end telemetry and observability in Databricks',
      ],
      stack: ['Qwen 2.5-0.5B (LoRA)', 'Llama 3.2-1B', 'Milvus Lite', 'Ollama', 'Databricks'],
    },
    {
      id: 'nuvlo',
      title: 'Nuvlo',
      subtitle: 'Bachelor’s Thesis (TFG)',
      problem:
        'Manually extracting Jira Cloud agile metrics and assembling sprint reports wastes hours every cycle and delays engineering visibility.',
      contribution:
        'Full-stack platform automating Jira Cloud agile metrics via Atlassian OAuth, backed by PostgreSQL/Prisma, Redis caching, Dockerized deployment, and automated testing across Vitest, Supertest, and Playwright.',
      impact: [
        'Sprint reporting compressed from hours to minutes',
        'Secure workspace connection via Atlassian OAuth',
        'Automated verification with Vitest, Supertest & Playwright',
      ],
      stack: ['React / Vite', 'Node / Express', 'PostgreSQL / Prisma', 'Redis', 'Docker', 'Playwright'],
    },
  ],
};

export const secondaryProjectsData: Record<Lang, SecondaryProject[]> = {
  es: [
    {
      title: 'EventEase',
      description: 'Aplicación de gestión y reserva de eventos con arquitectura estructurada en C# y ecosistema .NET.',
      stack: ['C#', '.NET'],
    },
    {
      title: 'Gmail Cleaner',
      description: 'Herramienta de automatización en Python conectada a la Gmail API para limpieza y organización masiva de bandejas.',
      stack: ['Python', 'Gmail API'],
    },
  ],
  en: [
    {
      title: 'EventEase',
      description: 'Event booking and management application built with C# and the .NET ecosystem.',
      stack: ['C#', '.NET'],
    },
    {
      title: 'Gmail Cleaner',
      description: 'Python automation utility integrated with the Gmail API for rule-based inbox cleanup.',
      stack: ['Python', 'Gmail API'],
    },
  ],
};

export const certificationsData: CertificationItem[] = [
  { name: 'Desarrollo con IA', issuer: 'BIG school', year: '2025' },
  { name: 'Microsoft Azure AI Essentials', issuer: 'Microsoft', year: '2025' },
  { name: 'Scientific Computing with Python', issuer: 'freeCodeCamp', year: '2025' },
  { name: 'ChatGPT and Python', issuer: 'Certificate', year: '2025' },
  { name: 'Google AI & Productivity', issuer: 'Google', year: '2025' },
  { name: 'APTIS CEFR C (English)', issuer: 'British Council', year: '2023' },
];

export const languagesData: Record<Lang, LanguageItem[]> = {
  es: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'C1 (APTIS CEFR C)' },
    { name: 'Italiano', level: 'A2' },
  ],
  en: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'C1 (APTIS CEFR C)' },
    { name: 'Italian', level: 'A2' },
  ],
};

export const skillGroups = [
  'Industrial Edge',
  'Industrial AI Suite',
  'Inspekto',
  'OPC UA',
  'MQTT',
  'Python',
  'SQL',
  'Databricks',
  'Power BI',
  'Ollama / LoRA / RAG',
  'Milvus Lite',
  'Docker',
  'React / TypeScript',
  'Node.js / Express',
  'PostgreSQL / Prisma',
  'Redis',
  'C# / .NET',
];
