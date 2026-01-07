import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // title = 'note-seed';
  title = '';
  list: string[] = [];

  add() {
    if (!this.title.trim()) return;
    this.list.unshift(this.title);
    this.title = '';
  }
}
