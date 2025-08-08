import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-themen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './themen.html',
  styleUrls: ['./themen.css']
})


export class ThemenComponent {
  grundwissen = [
    { name: 'Gefahrenzeichen', count: 4 },
    { name: 'Verbotszeichen', count: 41 },
    { name: 'Gebotszeichen, Vorrangzeichen', count: 11 },
    { name: 'Hinweiszeichen', count: 131 },
    { name: 'Vorrang', count: 57 },
    { name: 'Partnerkunde', count: 54 },
    { name: 'Fahrtauglichkeit, Gefahrenlehre', count: 52 },
    { name: 'Allgemeine Fahrordnung, Tunnel', count: 92 },
    { name: 'Besondere Verkehrsräume', count: 56 },
    { name: 'Wahl der Fahrgeschwindigkeit', count: 44 },
    { name: 'Halten, Parken / Umkehren, Links zufahren', count: 42 },
    { name: 'Fahrgeschwindigkeit und Sichtweite', count: 52 },
    { name: 'Überholen', count: 67 },
    { name: 'Bewegen im Verkehr', count: 46 },
    { name: 'Lenkerpflichten, Vormerkungen, Unfall', count: 56 },
    { name: 'Eisenbahnkreuzungen', count: 44 },
    { name: 'Geregelte Kreuzungen', count: 38 }
  ];

  bFragen = [
    { name: 'B - Rechtsvorschriften', count: 96 },
    { name: 'B - Personenbeförderung, Ladung, Anhänger', count: 90 },
    { name: 'B - Fahrzeugtechnik, Winterbetrieb', count: 96 },
    { name: 'B - Gefahrenlehre, Antriebe, Pannen', count: 56 },
    { name: 'B - Fahrdynamik, Bremsanlage', count: 36 }
  ];
  getBadgeClass(count: number): string {
    if (count >= 90) return 'badge-red';
    if (count >= 60) return 'badge-orange';
    if (count >= 30) return 'badge-yellow';
    return 'badge-green';
  }

}


