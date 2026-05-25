import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './destinations.html',
})
export class Destinations {
  protected ts = inject(TranslationService);
  readonly images = [
    'https://picsum.photos/seed/bali-terraces/800/600',
    'https://picsum.photos/seed/thai-golden/800/600',
    'https://picsum.photos/seed/alps-europe/800/600',
  ];
}
