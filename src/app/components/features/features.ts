import { Component, inject, signal, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './features.html',
})
export class Features implements AfterViewInit, OnDestroy {
  protected ts = inject(TranslationService);

  // [journeys, satisfaction, years] — animated up from 0
  protected counters = signal<[number, number, number]>([0, 0, 0]);

  @ViewChild('statsEl') private statsElRef!: ElementRef<HTMLElement>;
  private obs?: IntersectionObserver;

  ngAfterViewInit(): void {
    const el = this.statsElRef?.nativeElement;
    if (!el) return;
    this.obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.runCounters();
          this.obs?.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    this.obs.observe(el);
  }

  ngOnDestroy(): void { this.obs?.disconnect(); }

  private runCounters(): void {
    const targets: [number, number, number] = [500, 98, 12];
    const dur = 2200;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - (1 - p) ** 3;           // cubic ease-out
      this.counters.set(targets.map(v => Math.round(e * v)) as [number, number, number]);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
