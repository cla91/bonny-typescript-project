import Cittadino from "./models/Cittadino";
import Incentivo from "./models/Incentivo";
import Startup from "./models/Startup";

//Startup
const startup1 = new Startup(
  "FitApp",
  "app per il fitness",
  "App innovativa per tracciare l'attività fisica",
  ["monitoraggio passi", "programmi allenamento"]
);
const startup2 = new Startup(
  "GymTech",
  ["attrezzature sportive innovative", "tecnologie wearable"],
  "Startup che sviluppa attrezzature intelligenti",
  ["tapis roulant smart", "pesi con sensori"]
);

//Incentivi
const incentivo1 = new Incentivo("INC001", "Bonus sportivo giovani", 500, [
  "cittadini 18-30",
  "startup nel settore fitness",
]);
const incentivo2 = new Incentivo("INC002", "Bonus attrezzature smart", 1000, [
  "startup innovative nel settore sport",
]);

//Cittadini
const cittadino1 = new Cittadino("Mario", "Rossi", 25, ["running", "nuoto"]);
const cittadino2 = new Cittadino("Lucia", "Bianchi", 35, ["yoga", "pilates"]);

//Test Incentivi
//Startup riceve un incentivo nuovo
startup1.riceviIncentivo(incentivo1);
//Stesso incentivo assegnato di nuovo
startup1.riceviIncentivo(incentivo1);

//Incentivo assegnato tramite metodo di Incentivo
incentivo2.assegnaAStartup(startup2);
//Stesso incentivo assegnato di nuovo
incentivo2.assegnaAStartup(startup2);

//Mostra incentivi ricevuti
startup1.displayIncentiviRicevuti();
startup2.displayIncentiviRicevuti();

//Test Cittadini
//Cittadini partecipano a nuove attività
cittadino1.partecipaAttivita(startup1);
cittadino1.partecipaAttivita(startup2);
cittadino2.partecipaAttivita(startup2);
//Tentativo di partecipare di nuovo alla stessa attività
cittadino1.partecipaAttivita(startup2);
cittadino2.partecipaAttivita(startup2);

//Mostra attività a cui partecipano i cittadini
cittadino1.displayAttivitaPartecipata();
cittadino2.displayAttivitaPartecipata();
