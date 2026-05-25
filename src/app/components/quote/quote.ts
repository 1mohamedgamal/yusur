import { Component, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './quote.html',
})
export class Quote {
  protected ts = inject(TranslationService);
}
