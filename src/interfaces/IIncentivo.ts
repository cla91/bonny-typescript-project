import type { IStartup } from "./IStartup";

export interface IIncentivo {
  readonly codiceIdentificativo: string;
  descrizione: string;
  valore: number;
  criteriDiElegibilita: string[];
  assegnaAStartup(startup: IStartup): void;
}
