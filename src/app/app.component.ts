import { Component } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as exoDispo from '../assets/exoDispo.json';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
    title = 'muscle-groups';
  listeExoSemaine: any[] = [];
  fileContent: string = '';
  listeExoDisponible: any[] = [];
  exoDisponibles: any = exoDispo;
  
  // ✅ NOUVEAU : Dictionnaire qui stocke la couleur de chaque muscle
  muscleColors: { [key: string]: string } = {};

  constructor() {} // Inject HttpClient

  ngAfterViewInit(): void {
    this.populateExoDispo();
    this.calculJailTime(8, 16, 11);
  }

  selectExo(item : any) {
    this.listeExoSemaine.push(item);
    this.changeMuscleColor();
  }

  resetExoSemanie() {
    this.listeExoSemaine = [];
    this.muscleColors = {}; // ✅ On vide les couleurs, le schéma redevient gris
  }

  // ✅ NOUVEAU : Calcul propre des couleurs sans toucher au DOM
  changeMuscleColor() {
    this.muscleColors = {}; // Reset complet
    const counts: { [key: string]: number } = {};

    // 1. On compte le nombre d'exercices par muscle
    this.listeExoSemaine.forEach(exo => {
      exo.muscle.forEach((muscle: string) => {
        counts[muscle] = (counts[muscle] || 0) + 1;
      });
    });

    // 2. On attribue la couleur en fonction du compte
    for (const muscle in counts) {
      if (counts[muscle] === 1) {
        this.muscleColors[muscle] = "#FFFF00"; // Jaune
      } else if (counts[muscle] === 2) {
        this.muscleColors[muscle] = "#FFA500"; // Orange
      } else if (counts[muscle] >= 3) {
        this.muscleColors[muscle] = "#FF0000"; // Rouge
      }
    }
  }

  calculJailTime(kill : number, death : number, assist : number) {
    let jailTime = 0;
    jailTime = (death *5) - (kill) - (assist/2);
    
    let jailTimeString = jailTime.toString();
    let jailTimeSplit = jailTimeString.split(".");
    let minutes = jailTimeSplit[0];
    let secondsstring = jailTimeSplit[1];
    let seconds = parseInt(secondsstring) * 60 / 10 ;
    console.log("Jail Time : " + minutes + " minutes " + seconds + " seconds");
  }

  populateExoDispo() {
    for (const exo of this.exoDisponibles.default) {
      this.listeExoDisponible.push(exo);
    }
  }

  exportExoSemaine() {
    const data = JSON.stringify(this.listeExoSemaine, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exoSemaine.json';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  importExoDispo() {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = e => {
      const file = (e.target as HTMLInputElement).files![0];
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const json = JSON.parse(result);
        console.log(json);
      };
      reader.readAsText(file);
    };
    input.click();
  }

  exportExoDispo() {
    const data = JSON.stringify(this.exoDisponibles, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exoDispo.json';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  importExoSemaine() {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = e => {
      const file = (e.target as HTMLInputElement).files![0];
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        this.listeExoSemaine = JSON.parse(result);
        this.changeMuscleColor(); // On recalcule les couleurs à l'import !
      };
      reader.readAsText(file);
    };
    input.click();
  }
}