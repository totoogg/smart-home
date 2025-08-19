import { Injectable } from '@angular/core';
import { ModalDashboard } from '../types/modal';

@Injectable({
  providedIn: 'root',
})
export class ModalAddDashboard {
  readonly icons = [
    { icon: 'home', name: 'Home' },
    { icon: 'lightbulbOutline', name: 'Light' },
    { icon: 'thermostat', name: 'Thermostat' },
    { icon: 'security', name: 'Security' },
    { icon: 'power', name: 'Power' },
    { icon: 'videocam', name: 'Videocam' },
    { icon: 'speaker', name: 'Speaker' },
    { icon: 'blinds', name: 'Blinds' },
    { icon: 'garage', name: 'Garage' },
    { icon: 'router', name: 'Router' },
  ];

  createDashboard(data: ModalDashboard) {
    console.log(data);
  }

  deleteDashboard() {
    console.log('delete');
  }
}
