import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Facebook, Instagram, Linkedin, LucideAngularModule, Twitter } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule , LucideAngularModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  isScrolled = false;
  isMobileMenuOpen = false;

  navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About Us', href: '#about' },
    { label: 'Scholarship', href: '#scholarship' },
    { label: 'Event', href: '#news' },
    { label: 'New Semester', href: '#admissions' },
  ];

  socialLinks = [
    { icon: 'facebook', href: '#', label: 'Facebook' },
    { icon: 'twitter', href: '#', label: 'Twitter' },
    { icon: 'instagram', href: '#', label: 'Instagram' },
    { icon: 'linkedin', href: '#', label: 'LinkedIn' },
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = (window.pageYOffset || document.documentElement.scrollTop || 0) > 50;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
