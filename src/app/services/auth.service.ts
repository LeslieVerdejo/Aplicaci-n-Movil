import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(user: string, pass: string): boolean {
    return user === 'leslie' && pass === '1234';
  }

  logout() {
    localStorage.removeItem('user');
  }
}