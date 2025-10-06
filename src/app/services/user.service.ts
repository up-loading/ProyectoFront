import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  username: string = '';

  setUsername(name: string) {
    this.username = name;
  }

  getUsername() {
    return this.username;
  }
}
