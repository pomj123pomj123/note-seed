import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared-imports';
import { Note } from '../../models/note.model';


const STORAGE_KEY = 'today-has-list';

@Component({
  standalone: true,
  selector: 'app-timeline',
  imports: [...SHARED_IMPORTS],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css'
})
export class TimelineComponent  implements OnInit {

  groupedNotes: { date: string; items: Note[] }[] = [];

  list: Note[] = [];


  ngOnInit() {

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      this.list = JSON.parse(raw);
    }
    console.log(this.list);

    const sorted = [...this.list].sort(
      (a, b) => b.createAt - a.createAt
    );

    const map = new Map<string, Note[]>();

    for (const item of sorted) {
      const d = new Date(item.createAt);
      const key = this.formatDate(d); // 2026-01-05

      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(item);
    }

    this.groupedNotes = Array.from(map.entries()).map(
      ([date, items]) => ({ date, items })
    );
  }

  formatDate(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
}
