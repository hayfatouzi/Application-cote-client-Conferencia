import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../Model/conferencia';

@Component({
  selector: 'app-conf-details',
  imports: [DatePipe],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {

  readonly conference = input<Conference | null>(null);
  readonly registrationRequested = output<Conference>();

}
