import { Component, inject, signal, HostListener } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  // No styleUrl — all styles are in global styles.css
})
export class Navbar {
  protected ts       = inject(TranslationService);
  protected scrolled = signal(false);
  protected menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void { this.scrolled.set(window.scrollY > 30); }

  toggleMenu(): void { this.menuOpen.update(v => !v); }
  closeMenu():  void { this.menuOpen.set(false); }
}
