import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  menuItems = [
    { name: 'Espresso', description: 'Rich, full-bodied dark roast classic', price: '$3.50', image: '/assets/images/menu_espresso.png' },
    { name: 'Cappuccino', description: 'Espresso with steamed milk and deep foam', price: '$4.50', image: '/assets/images/gallery_1.png' },
    { name: 'Butter Croissant', description: 'Flaky, buttery, baked fresh daily', price: '$4.00', image: '/assets/images/menu_croissant.png' },
    { name: 'Chocolate Cake', description: 'Decadent multi-layered rich cake', price: '$6.50', image: '/assets/images/menu_cake.png' },
  ];
}
