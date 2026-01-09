import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared-imports';
import { Note } from '../../models/note.model';

const STORAGE_KEY = 'today-has-list';

@Component({
  standalone: true,
  selector: 'app-today',
  imports: [...SHARED_IMPORTS],
  templateUrl: './today.component.html',
  styleUrl: './today.component.css'
})

export class TodayComponent implements OnInit {
  title = '';
  list: Note[] = []; 
  showDone = true;

  ngOnInit() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      this.list = JSON.parse(raw);
    }
  }

  add() {
    if (!this.title.trim()) return;

    const now = new Date();

    const date = new Date(now);
    date.setHours(0, 0, 0, 0);

    this.list.unshift({
      title: this.title,
      done: false,
      createDate: date.getTime(), // 用來分「哪一天」
      createAt: now.getTime()     // 用來排順序
    });
    this.save();
    this.title = '';
  }

  toggle(item: Note) {
    item.done = !item.done;
    this.save();
  }

  remove(target: Note) {
    const index = this.list.indexOf(target);
    if (index === -1) return;

    this.list.splice(index, 1);
    this.save();
  }

  save() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(this.list)
    );
  }

  // 顯示用getter
  get todayList() { 
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.list.filter(
      item => item.createDate === today.getTime()
    );
  }
  // get allList() { ... }
  // get doneList() { ... }
}
