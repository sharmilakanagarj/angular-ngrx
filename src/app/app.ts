import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { User } from '../State/store';
import { loadUsersFailure, loadUsersSuccess, loginUser } from '../State/ngrx-action';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,AsyncPipe,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  protected readonly title = signal('angular-ngrx');

  private store = inject(Store<{ users: User[] }>); 

  users$ = this.store.select('users'); 

  constructor() {}

  ngOnInit(): void {

    this.store.dispatch(loadUsersSuccess({
      users: [
        {
          id: 5,
          name: 'Chelsey Dietrich',
          userName: 'Kamren',
          email: 'ssc34@gmail.com'
        }
      ]
    }));   
  }

  onLogin(){
 this.store.dispatch(loginUser({
      userName: 'Bret',
      email: 'Bret123@gmail.com'
    }));
  }
}
