import { Component, inject } from '@angular/core';
import { TranslationService } from './core/services/translation.service';
import { Navbar }       from './components/navbar/navbar';
import { Hero }         from './components/hero/hero';
import { Destinations } from './components/destinations/destinations';
import { Features }     from './components/features/features';
import { Quote }        from './components/quote/quote';
import { Contact }      from './components/contact/contact';
import { Footer }       from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, Destinations, Features, Quote, Contact, Footer],
  templateUrl: './app.html',
  // No styleUrl — all styles are in global styles.css
})
export class App {
  protected ts = inject(TranslationService);
}
