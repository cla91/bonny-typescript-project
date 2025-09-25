import type { IIncentivo } from "./IIncentivo";

export interface IStartup {
  nome: string;
  settoreDiFocus: string | string[];
  descrizione: string;
  prodottiServiziOfferti: string[];
  riceviIncentivo(incentivo: IIncentivo): void;
}
