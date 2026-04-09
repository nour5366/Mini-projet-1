import { Routes } from '@angular/router';
import { SeriesComponent } from './series/series';
import { AddSerieComponent } from './add-serie/add-serie';
import { UpdateSerieComponent } from './update-serie/update-serie';

export const routes: Routes = [
  { path: 'series', component: SeriesComponent },
  { path: 'add-serie', component: AddSerieComponent },
  { path: 'updateSerie/:id', component: UpdateSerieComponent },
  { path: '', redirectTo: 'series', pathMatch: 'full' }
];
