import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const STORAGE_KEY = 'today-has-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit {
  // title = 'note-seed';
  title = '';
  list: { title: string; done: boolean }[] = [];
  showDone = true;

  ngOnInit() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      this.list = JSON.parse(raw);
    }
  }

  add() {
    if (!this.title.trim()) return;

    this.list.unshift({    
      title: this.title,
      done: false,
    });
    
    this.title = '';
  }

  toggle(item: { title: string; done: boolean }) {
    item.done = !item.done;
    this.save();
  }

  remove(index: number) {
    this.list.splice(index, 1);
    this.save(); // 或 this.done();
  }

  save() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(this.list)
    );
  }
}
