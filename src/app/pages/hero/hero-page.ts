import {
  Component,
  computed,
  signal,
} from '@angular/core';

@Component({
  standalone: true,
  templateUrl: 'hero-page.html',
})
export class HeroPageComponent {
  name = signal('Ironman');
  age = signal(45);
  capitallizedName = computed(() =>
    this.name().toUpperCase(),
  );

  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  changeAge() {
    this.age.set(60);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
}
