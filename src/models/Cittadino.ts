import type { ICittadino } from "../interfaces/ICittadino";
import type { IStartup } from "../interfaces/IStartup";

export default class Cittadino implements ICittadino {
  nome: string;
  cognome: string;
  eta: number;
  interessiSportivi: string[];
  public attivitaPartecipata: IStartup[];

  constructor(
    nome: string,
    cognome: string,
    eta: number,
    interessiSportivi: string[]
  ) {
    this.nome = nome;
    this.cognome = cognome;
    this.eta = eta;
    this.interessiSportivi = interessiSportivi;
    this.attivitaPartecipata = [];
  }

  partecipaAttivita(startup: IStartup): void {
    const attivitaGiaPartecipata = this.attivitaPartecipata.find(
      (item) => item.nome === startup.nome
    );
    if (attivitaGiaPartecipata) {
      console.log(
        `${this.nome} ${this.cognome} sta gia partecipando alle attività della startup ${startup.nome}`
      );
    } else {
      this.attivitaPartecipata.push(startup);
      console.log(
        `${this.nome} ${this.cognome} è stato aggiunto alle attività della startup ${startup.nome}`
      );
    }
  }
  public displayAttivitaPartecipata(): void {
    if (this.attivitaPartecipata.length === 0) {
      console.log(
        `${this.nome} ${this.cognome} ancora non partecipa ad alcuna attività.`
      );
    } else {
      console.log(
        `${this.nome} ${this.cognome} sta partecipando alle attività delle startup:`
      );
      for (let startup of this.attivitaPartecipata) {
        console.log(
          `- ${startup.nome}, le cui attività sono: ${startup.prodottiServiziOfferti}`
        );
      }
    }
  }
}
