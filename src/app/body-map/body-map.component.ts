import { Component, Input } from '@angular/core';
import { bodyFront, BodyPart } from '../models/bodyFront'; // Vérifie bien le chemin !

@Component({
  selector: 'app-body-map',
  templateUrl: './body-map.component.html',
  styleUrls: ['./body-map.component.css']
})
export class BodyMapComponent {
  // ✅ C'est cet @Input qui permet de recevoir les couleurs du parent
  @Input() muscleColors: { [key: string]: string } = {};
  
  bodyParts: BodyPart[] = bodyFront;

  getFillColor(slug: string): string {
    // Si on a une couleur calculée pour ce slug, on l'utilise, sinon gris foncé
    return this.muscleColors[slug] || '#3f3f3f';
  }
}