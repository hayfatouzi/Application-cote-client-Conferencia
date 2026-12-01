import { Component } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Model/conferencia';
import { ConfDetails } from '../conf-details/conf-details';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, NgClass, UpperCasePipe, FormsModule, ConfDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTerm = '';
  selectedConference: Conference | null = null;
  conferences: Conference[] = [

  {

   id: 1,

   title: 'Angular 21 Conference',

   description: 'Les nouveautés d’Angular 21 : signals, zoneless et contrôle de flux natif.',

   date: new Date(2027, 10, 15),

   place: 'Tunis',

   maxParticipants: 100,

   nbParticipants: 75,

  },

  {

   id: 2,

   title: 'Signals Workshop',

   description: 'Atelier pratique sur la gestion d’état réactive avec les signals.',

   date: new Date(2027, 10, 30),

   place: 'Ariana',

   maxParticipants: 30,

   nbParticipants: 24,

  },

  {

   id: 3,

   title: 'Web Conference',

   description: 'Panorama des technologies web modernes.',

   date: new Date(2027, 10, 20),

   place: 'Sousse',

   maxParticipants: 50,

   nbParticipants: 50,

  },

  {

   // Conférence passée : elle ne doit PAS apparaître (filtre « à venir »)

   id: 4,

   title: 'TypeScript Day',

   description: 'Édition 2025, déjà terminée.',

   date: new Date(2025, 4, 10),

   place: 'Monastir',

   maxParticipants: 80,

   nbParticipants: 80,

  },

 ];

 today = new Date();

  get visibleConferences(): Conference[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.conferences.filter((conference) =>
      conference.date > this.today &&
      conference.title.toLowerCase().includes(search)
    );
  }

  getRemainingPlaces(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  inscribe(conference: Conference): void {
    if (this.getRemainingPlaces(conference) > 0) {
      conference.nbParticipants++;
    }
  }
}
