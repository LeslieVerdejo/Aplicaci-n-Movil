import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCard,
  IonCardContent,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.page.html',
  styleUrls: ['./add-event.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonCard,
    IonCardContent
  ]
})
export class AddEventPage {

  nombre = '';
  fecha = '';

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  guardarEvento() {
    if (!this.nombre || !this.fecha) {
      alert('Completa todos los campos');
      return;
    }

    const nuevoEvento: Event = {
      id: Date.now(),
      nombre: this.nombre,
      fecha: this.fecha
    };

    this.eventService.addEvent(nuevoEvento);
    this.router.navigate(['/events']);
  }
}