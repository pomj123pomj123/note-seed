import { Routes } from '@angular/router';
import { TodayComponent } from './pages/today/today.component';
import { TimelineComponent } from './pages/timeline/timeline.component';

export const routes: Routes = [
  { path: '', component: TodayComponent },
  { path: 'all', component: TimelineComponent },
];
