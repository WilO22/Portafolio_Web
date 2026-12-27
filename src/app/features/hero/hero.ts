import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TechItem {
  id: 'angular' | 'typescript' | 'tailwind' | 'firebase' | 'nextjs' | 'zod' | 'odoo' | 'git';
  name: string;
  role: string;
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  standalone: true
})
export class Hero {
  protected readonly coreStack: TechItem[] = [
    { id: 'angular', name: 'Angular 20', role: 'SPA y PWA' },
    { id: 'typescript', name: 'TypeScript', role: 'Tipado estático' },
    { id: 'tailwind', name: 'Tailwind CSS 4', role: 'Estilos UI' },
    { id: 'firebase', name: 'Firebase', role: 'Auth y Firestore' },
    { id: 'nextjs', name: 'Next.js', role: 'React / UI' },
    { id: 'zod', name: 'Zod', role: 'Validación' },
    { id: 'odoo', name: 'Odoo ERP API', role: 'Integración API' },
    { id: 'git', name: 'Git', role: 'Versionado' }
  ];
}
