import { Injectable } from '@angular/core';
import { Series } from '../model/series.model';
import { Pays } from '../model/pays.model';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  series: Series[];
  pays: Pays[];

  constructor() {
    this.pays = [
      { codePays: 1, nomPays: 'USA', continent: 'Amérique' },
      { codePays: 2, nomPays: 'France', continent: 'Europe' },
      { codePays: 3, nomPays: 'Corée du Sud', continent: 'Asie' }
    ];

    this.series = [
      {
        codeSerie: 1,
        titreSerie: 'Breaking Bad',
        nombreEpisodes: 62,
        dateLancement: new Date('2008-01-20'),
        pays: this.pays[0]
      },
      {
        codeSerie: 2,
        titreSerie: 'Lupin',
        nombreEpisodes: 15,
        dateLancement: new Date('2021-01-08'),
        pays: this.pays[1]
      },
      {
        codeSerie: 3,
        titreSerie: 'Squid Game',
        nombreEpisodes: 9,
        dateLancement: new Date('2021-09-17'),
        pays: this.pays[2]
      }
    ];
  }

  listeSeries(): Series[] {
    return this.series;
  }

  ajouterSerie(ser: Series) {
    this.series.push(ser);
  }

  supprimerSerie(ser: Series) {
    const index = this.series.indexOf(ser, 0);
    if (index > -1) {
      this.series.splice(index, 1);
    }
  }

  serie! : Series;
  consulterSerie(id: number): Series {
    this.serie = this.series.find(s => s.codeSerie == id)!;
    return this.serie;
  }

  updateSerie(ser: Series) {
    //chercher la serie ser du tableau series
    const index = this.series.indexOf(ser, 0);
    if (index > -1) {
      this.series.splice(index, 1); //supprimer l'ancien élément
      this.series.splice(index, 0, ser); // insérer le nouvel élément
    }
  }

  trierSeries() {
    this.series = this.series.sort((n1, n2) => {
      if (n1.codeSerie! > n2.codeSerie!) {
        return 1;
      }
      if (n1.codeSerie! < n2.codeSerie!) {
        return -1;
      }
      return 0;
    });
  }

  listePays(): Pays[] {
    return this.pays;
  }

  consulterPays(id: number): Pays {
    return this.pays.find(p => p.codePays == id)!;
  }
}
