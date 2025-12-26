import { Injectable } from '@angular/core';
import { Event } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private key = 'events';

  getEvents(): Event[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  addEvent(event: Event) {
    const events = this.getEvents();
    events.push(event);
    localStorage.setItem(this.key, JSON.stringify(events));
  }
}