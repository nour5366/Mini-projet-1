import { Component, OnInit } from '@angular/core';
import { Series } from '../model/series.model';
import { SeriesService } from '../services/series.service';
import { Router } from '@angular/router';
import { Pays } from '../model/pays.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-serie',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-serie.html',
  styleUrl: './add-serie.css'
})
export class AddSerieComponent implements OnInit {
  newSerie: Series = {};
  pays! : Pays[];
  newIdPays! : number;
  newPays! : Pays;

  constructor(private seriesService: SeriesService, private router: Router) { }

  ngOnInit(): void {
    this.pays = this.seriesService.listePays();
  }

  ajouterSerie() {
    console.log(this.newSerie);
    this.newPays = this.seriesService.consulterPays(this.newIdPays);
    this.newSerie.pays = this.newPays;
    this.seriesService.ajouterSerie(this.newSerie);
    this.router.navigate(['series']);
  }
}
