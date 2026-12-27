import { Component, signal } from '@angular/core';

interface Certification {
  id: string;
  title: string;
  provider: string;
  period: string;
  hours: string;
}

@Component({
  selector: 'app-certifications',
  templateUrl: './certifications.html',
  standalone: true
})
export class Certifications {
  readonly certifications = signal<Certification[]>([
    {
      id: 'ecos-internship',
      title: 'Prácticas Profesionales en Innovación Tecnológica',
      provider: 'Ecos Foundation · Co-emitido por ENAVOL',
      period: 'Feb 2026 – Ago 2026',
      hours: '240 h'
    },
    {
      id: 'dmc-fullstack',
      title: 'Especialización en Desarrollo Web Fullstack',
      provider: 'DMC Institute',
      period: 'May 2026 – Jul 2026',
      hours: '68 h'
    },
    {
      id: 'nomada-fullstack',
      title: 'Desarrollo Web Full Stack (Nivel Avanzado)',
      provider: 'Nómada',
      period: 'Sep 2024 – Ene 2026',
      hours: '620 h'
    }
  ]);
}
