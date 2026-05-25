import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

// Five curated picsum slides — natural places and sea
const SLIDES = [
  { src: 'https://picsum.photos/seed/turquoise-sea/1920/1080',    alt: 'Turquoise sea' },
  { src: 'https://picsum.photos/seed/tropical-coast/1920/1080',   alt: 'Tropical coast' },
  { src: 'https://picsum.photos/seed/mountain-lake/1920/1080',    alt: 'Mountain lake' },
  { src: 'https://picsum.photos/seed/ocean-sunrise/1920/1080',    alt: 'Ocean at sunrise' },
  { src: 'https://picsum.photos/seed/forest-waterfall/1920/1080', alt: 'Forest waterfall' },
];

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
})
export class Hero implements OnInit, OnDestroy {
  protected ts      = inject(TranslationService);
  readonly slides   = SLIDES;
  protected current = signal(0);
  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void  { this.startAutoPlay(); }
  ngOnDestroy(): void { this.stopAutoPlay(); }

  private startAutoPlay(): void {
    this.timer = setInterval(() => this.next(), 5500);
  }

  private stopAutoPlay(): void {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  }

  next(): void {
    this.current.update(i => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.current.update(i => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(index: number): void {
    this.current.set(index);
    // Reset auto-play timer on manual navigation
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
