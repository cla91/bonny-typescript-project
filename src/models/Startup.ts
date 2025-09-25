import type { IIncentivo } from "../interfaces/IIncentivo";
import type { IStartup } from "../interfaces/IStartup";

export default class Startup implements IStartup {
  nome: string;
  settoreDiFocus: string | string[];
  descrizione: string;
  prodottiServiziOfferti: string[];
  public incentiviRicevuti: IIncentivo[];

  constructor(
    nome: string,
    settoreDiFocus: string | string[],
    descrizione: string,
    prodottiServiziOfferti: string[]
  ) {
    this.nome = nome;
    this.settoreDiFocus = settoreDiFocus;
    this.descrizione = descrizione;
    this.prodottiServiziOfferti = prodottiServiziOfferti;
    this.incentiviRicevuti = [];
  }
  riceviIncentivo(incentivo: IIncentivo): void {
    const incentivoGiaPresente = this.incentiviRicevuti.find(
      (item) => item.codiceIdentificativo === incentivo.codiceIdentificativo
    );
    if (!incentivoGiaPresente) {
      this.incentiviRicevuti.push(incentivo);
      console.log(
        `Startup ${this.nome} ha ricevuto l'incentivo con codice: ${incentivo.codiceIdentificativo}.`
      );
    } else {
      console.log(
        `L'incentivo con il codice ${incentivo.codiceIdentificativo} è gia stato ricevuto dalla Startup ${this.nome}.`
      );
    }
  }
  public displayIncentiviRicevuti(): void {
    if (this.incentiviRicevuti.length === 0) {
      console.log(
        `Startup ${this.nome} non ha ancora ricevuto alcun incentivo.`
      );
    } else {
      console.log(`Lista di incentivi ricevuti dalla Startup ${this.nome}:`);
      for (let incentivo of this.incentiviRicevuti) {
        console.log(
          `- CodiceIdentificativo: ${incentivo.codiceIdentificativo}, Descrizione: ${incentivo.descrizione}`
        );
      }
    }
  }
}
