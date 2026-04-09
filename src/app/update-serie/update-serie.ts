import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeriesService } from '../services/series.service';
import { Series } from '../model/series.model';
import { Pays } from '../model/pays.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-serie',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-serie.html',
  styleUrl: './update-serie.css'
})
export class UpdateSerieComponent implements OnInit {
  currentSerie: Series = {};
  pays! : Pays[];
  updatedIdPays! : number;

  constructor(private activatedRoute: ActivatedRoute,
              private router: Router,
              private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.pays = this.seriesService.listePays();
    this.currentSerie = this.seriesService.consulterSerie(this.activatedRoute.snapshot.params['id']);
    // console.log(this.currentSerie);
    this.updatedIdPays = this.currentSerie.pays!.codePays;
  }

  updateSerie() {
    // Step 26: Return to the list after modification
    // console.log(this.currentSerie);
     
    this.currentSerie.pays = this.seriesService.consulterPays(this.updatedIdPays);
    this.seriesService.updateSerie(this.currentSerie);
    this.router.navigate(['series']);
  }
}
