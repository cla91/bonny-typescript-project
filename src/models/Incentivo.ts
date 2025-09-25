import type { IIncentivo } from "../interfaces/IIncentivo";
import type { IStartup } from "../interfaces/IStartup";

export default class Incentivo implements IIncentivo {
  readonly codiceIdentificativo: string;
  descrizione: string;
  valore: number;
  criteriDiElegibilita: string[];

  constructor(
    codiceIdentificativo: string,
    descrizione: string,
    valore: number,
    criteriDiElegibilita: string[]
  ) {
    this.codiceIdentificativo = codiceIdentificativo;
    this.descrizione = descrizione;
    this.valore = valore;
    this.criteriDiElegibilita = criteriDiElegibilita;
  }
  assegnaAStartup(startup: IStartup): void {
    startup.riceviIncentivo(this);
  }
}
