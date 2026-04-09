import { Pays } from './pays.model';

export interface Series {
    codeSerie? : number;
    titreSerie? : string;
    nombreEpisodes? : number;
    dateLancement? : Date;
    pays? : Pays;
}
