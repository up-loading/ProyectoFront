import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

interface Perro {
  nombre: string;
  imagen: string;
  esperanzaVida: string;
  descripcion: string;
}

@Component({
  selector: 'app-contenido-principal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contenido-principal.component.html',
  styleUrls: ['./contenido-principal.component.css']
})
export class ContenidoPrincipalComponent {
  usuario: string;
  perros: Perro[] = [
    { nombre: 'Labrador', imagen: 'https://valmajano.com/wp-content/uploads/2022/12/1L5A1758.jpg', esperanzaVida: '10-12 años', descripcion: 'Perro amigable y activo.' },
    { nombre: 'Bulldog', imagen: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Bulldog_inglese.jpg/1200px-Bulldog_inglese.jpg', esperanzaVida: '8-10 años', descripcion: 'Tranquilo y cariñoso.' },
    { nombre: 'Pastor Alemán', imagen: 'https://www.hola.com/horizon/landscape/a71e34a2a6e2-cosassobrepastoraleman-t.jpg', esperanzaVida: '9-13 años', descripcion: 'Inteligente y protector.' },
  ];

  // Tarjeta seleccionada
  perroSeleccionado: Perro = this.perros[0];

  constructor(private userService: UserService) {
    this.usuario = this.userService.getUsername();
  }

  seleccionarPerro(perro: Perro) {
    this.perroSeleccionado = perro;
  }
}
