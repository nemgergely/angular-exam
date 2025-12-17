import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly USER_KEY = 'user';
  private readonly SEARCH_KEY = 'searchCount';

  private userSubject = new BehaviorSubject<string | null>(null);
  user$ = this.userSubject.asObservable();

  constructor() {
    const user = localStorage.getItem(this.USER_KEY);
    if (user) {
      this.userSubject.next(JSON.parse(user).name);
    }
  }

  register(user: User) {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  login(email: string, password: string): boolean {
    const user = JSON.parse(localStorage.getItem(this.USER_KEY)!);

    if(user && user.email === email && user.password === password) {
      this.userSubject.next(user.name);
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return !!this.userSubject.value;
  }

  incrementSearch() {
    const count = Number(localStorage.getItem(this.SEARCH_KEY)) || 0;
    localStorage.setItem(this.SEARCH_KEY, String(count + 1));
  }

  canSearch(): boolean {
    return this.isLoggedIn() || (Number(localStorage.getItem(this.SEARCH_KEY)) || 0) < 3;
  }

  logout() {
    localStorage.clear();
    this.userSubject.next(null);
  }
}
