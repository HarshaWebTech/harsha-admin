import { Component } from '@angular/core';

import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  currentUser: User | null = {
    id: 1,
    name: 'Harsha',
    email: 'harsha@harshaadmin.com',
    role: 'Administrator'
  };

  get displayName(): string {
    return this.currentUser?.name ?? 'Harsha';
  }

}