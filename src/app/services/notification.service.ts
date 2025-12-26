import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  async init() {
    await LocalNotifications.requestPermissions();
  }

  async scheduleNotification(
    title: string,
    body: string,
    date: Date
  ) {
    await LocalNotifications.schedule({
      notifications: [
        {
          title,
          body,
          id: Date.now(),
          schedule: { at: date }
        }
      ]
    });
  }
}