import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../core/services/translation.service';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
})
export class Contact {
  protected ts        = inject(TranslationService);
  protected submitted = signal(false);
  protected form      = { name: '', email: '', message: '' };

  submit(): void {
    if (this.form.name && this.form.email && this.form.message) {
      this.submitted.set(true);
      this.form = { name: '', email: '', message: '' };
    }
  }
}
