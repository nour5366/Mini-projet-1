import { Component, OnInit } from '@angular/core';
import { Series } from '../model/series.model';
import { SeriesService } from '../services/series.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-series',
  imports: [CommonModule, RouterLink],
  templateUrl: './series.html',
  styleUrl: './series.css'
})
export class SeriesComponent implements OnInit {
  series! : Series[];

  constructor(private seriesService: SeriesService) {
    this.series = seriesService.listeSeries();
  }

  ngOnInit(): void {
  }


  supprimerSerie(s: Series) {
    // console.log(s);
    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.seriesService.supprimerSerie(s);
    }
  }
}
