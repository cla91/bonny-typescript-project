# Bonny Startup Simulation - TypeScript Project

This repository contains a **TypeScript project** developed as part of the [**Start2Impact TypeScript course**](https://www.start2impact.it/). The project models a simplified system of a startup that facilitates citizen access to government incentives, focusing on interactions between startups, state incentives, and participating citizens.
[CodePen Link](https://codepen.io/cla91/pen/MYKaMmy?editors=0001)

> **Note:** All code, variable names, and comments are written in **Italian**.

## Project Overview

The project simulates a system with three main entities:

1. **Startup (`IStartup` / `Startup`)**  
   Represents innovative startups in the sports sector, capable of receiving government incentives.

2. **Incentive (`IIncentivo` / `Incentivo`)**  
   Represents government incentives designed to promote physical activity and sports.

3. **Citizen (`ICittadino` / `Cittadino`)**  
   Represents citizens participating in initiatives promoted by startups through these incentives.

### Core Features

- **Assigning incentives to startups**  
  Startups can receive incentives via the `riceviIncentivo` method, which prevents duplicate assignments.

- **Citizen participation in activities**  
  Citizens can participate in startup activities using `partecipaAttivita`. Duplicate participation is prevented and tracked.

- **BONUS: Display methods**  
  Helper methods are included to list received incentives for startups and the activities each citizen has joined.

## Project Structure

```
src/
├─ interfaces/
│ ├─ IStartup.ts
│ ├─ IIncentivo.ts
│ └─ ICittadino.ts
├─ models/
│ ├─ Startup.ts
│ ├─ Incentivo.ts
│ └─ Cittadino.ts
├─ main.ts # Example instantiation and testing
index.html # Entry point to run the project in the browser
```

- The project is initialized using **Vite**, allowing you to run it in the browser and see the console output directly.ù

### How to run

1. Clone the repository:

```bash
git clone https://github.com/cla91/bonny-typescript-project.git
```

2. Install dependencies

```bash
npm install
```

3. Start development server

```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the console (usually http://localhost:5173/) to see the `console.log` outputs from your Typescript code.

## Codepen

As requested in the course, the entire TypeScript code will also be available in a CodePen for easy online execution and sharing.
[CodePen Link](https://codepen.io/cla91/pen/MYKaMmy?editors=0001)

- The CodePen will include the same logic and display outputs using `console.log`.
- It allows running and testing the project without installing anything locally.
