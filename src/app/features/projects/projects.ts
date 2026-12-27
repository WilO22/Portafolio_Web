import { Component, signal } from '@angular/core';

interface Project {
  id: string;
  period: string;
  title: string;
  role: string;
  frontendSummary: string;
  qaSummary: string;
  demoUrl: string;
  hostLabel: string;
  stack: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  standalone: true
})
export class Projects {
  readonly flagship = signal<Project>({
    id: 'ogosi-dent',
    period: 'Mar 2026 – Actualidad',
    title: 'Ogosi Dent',
    role: 'Gestión clínica y reservas',
    frontendSummary: 'Mantenimiento y nuevas funciones de agenda, pacientes, horarios, promociones e historias clínicas.',
    qaSummary: 'Operación diaria, criterios de aceptación, pruebas exploratorias, UAT manual y soporte offline PWA antes de cada publicación.',
    demoUrl: 'https://ogosident.com/',
    hostLabel: 'ogosident.com',
    stack: 'Angular 20 · TypeScript · Tailwind CSS 4 · Firebase · PWA',
    image: 'projects/ogosident.png',
    imageAlt: 'Captura real de la página principal de ogosident.com en producción'
  });

  readonly supporting = signal<Project[]>([
    {
      id: 'enavol',
      period: 'Feb 2026 – Ago 2026',
      title: 'ENAVOL 2026 · Ecos Foundation',
      role: 'Prácticas profesionales',
      frontendSummary: 'Integración de componentes UI en Next.js, React y Tailwind CSS junto al líder técnico, usando Git y Conventional Commits.',
      qaSummary: 'Validación funcional de autenticación y formularios con Zod, verificación de consumo de APIs de Odoo ERP y pruebas manuales previas a producción.',
      demoUrl: 'https://enavol.ecosfoundation.ong/',
      hostLabel: 'enavol.ecosfoundation.ong',
      stack: 'Next.js · React · Zod · Odoo ERP API',
      image: 'projects/enavol.png',
      imageAlt: 'Captura real de la plataforma ENAVOL 2026 de Ecos Foundation'
    },
    {
      id: 'catalogo-web',
      period: 'Dic 2025 – Actualidad',
      title: 'Catálogo Web',
      role: 'SaaS multi-tenant propio (piloto)',
      frontendSummary: 'PWA multi-tenant para catálogos digitales, pedidos por WhatsApp y panel administrativo, desarrollada con apoyo de agentes de IA y revisión manual.',
      qaSummary: 'Pruebas manuales de extremo a extremo en catálogo, carrito, checkout por WhatsApp, persistencia de órdenes en Firestore y alta de tiendas.',
      demoUrl: 'https://micatalogoweb.store/',
      hostLabel: 'micatalogoweb.store',
      stack: 'Angular 20 · Firebase · PWA · Multi-tenant',
      image: 'projects/catalogoweb.png',
      imageAlt: 'Captura real de la plataforma micatalogoweb.store en producción'
    }
  ]);
}
