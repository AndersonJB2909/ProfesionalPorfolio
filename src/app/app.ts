import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('profesional-portfolio');

  // Manejo de estado utilizando Signals para el nuevo flujo de Angular
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  isPdfModalOpen = signal(false);

  navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Works', href: '#works' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  // Escucha del scroll de la página
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  // Métodos del menú móvil
  toggleMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.mobileMenuOpen.set(false);
  }

  // Métodos del modal PDF
  openPdfModal() {
    this.isPdfModalOpen.set(true);
  }

  closePdfModal() {
    this.isPdfModalOpen.set(false);
  }

  // Manejador del formulario de contacto
  onSubmit(event: Event) {
    event.preventDefault();
    alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
    const target = event.target as HTMLFormElement;
    target.reset();
  }

}
