import { Component, signal } from '@angular/core';
import { TaskComponent } from './task/task';

@Component({
  selector: 'app-root',
  imports: [TaskComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
