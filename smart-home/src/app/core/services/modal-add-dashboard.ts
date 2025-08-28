import { Injectable, inject } from '@angular/core';
import { ModalDashboard } from '../types/modal';
import { Store } from '../state/dashboard-signal-store';

@Injectable({
  providedIn: 'root',
})
export class ModalAddDashboard {
  store = inject(Store);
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

  createDashboard(data: ModalDashboard): void {
    this.store.createDashboard(data);
  }

  deleteDashboard(id: string | null): void {
    this.store.deleteDashboard(id ?? '');
  }
}
