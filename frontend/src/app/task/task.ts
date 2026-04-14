import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Task } from '../type/task.type';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task',
  imports: [FormsModule, CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class TaskComponent implements OnInit {
  title = 'Task Tracker';
  newTask = '';
  tasks = signal<Task[]>([]);

  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/tasks';

  ngOnInit() {
    this.load();
  }

  load() {
    this.http.get<Task[]>(this.apiUrl).subscribe((res) => this.tasks.set(res));
  }

  add() {
    const title = this.newTask.trim();

    if (!title) return;

    this.http.post(this.apiUrl, { title: this.newTask }).subscribe(() => {
      this.newTask = '';
      this.load();
    });
  }

  toggle(id: number) {
    this.http.patch(`${this.apiUrl}/${id}/toggle`, {}).subscribe(() => this.load());
  }

  delete(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.load());
  }

  doneCount() {
    return this.tasks().filter((task) => task.done).length;
  }

  pendingCount() {
    return this.tasks().filter((task) => !task.done).length;
  }
}
