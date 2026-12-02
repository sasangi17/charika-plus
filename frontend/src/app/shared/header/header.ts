import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  @Input() userName = 'Imasha Perera';
  @Input() userEmail = 'imiperera@gmail.com';

  constructor(private router: Router) {}

  logout(): void {
    this.router.navigate(['/login']);
  }
}
