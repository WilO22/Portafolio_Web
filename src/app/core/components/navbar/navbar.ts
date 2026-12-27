import { Component, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActiveSectionService } from '../../services/active-section.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  standalone: true
})
export class Navbar {
  private readonly activeSectionService = inject(ActiveSectionService);
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly activeSection = this.activeSectionService.activeSection;

  protected readonly isMenuOpen = signal(false);
  protected readonly isCvMenuOpen = signal(false);
  protected readonly isScrolled = signal(false);

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 24);
    }
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update(open => !open);
    this.isCvMenuOpen.set(false);
  }

  protected toggleCvMenu(): void {
    this.isCvMenuOpen.update(open => !open);
  }

  protected closeCvMenu(): void {
    this.isCvMenuOpen.set(false);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
    this.isCvMenuOpen.set(false);
  }
}
