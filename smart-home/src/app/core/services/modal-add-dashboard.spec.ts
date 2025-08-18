import { TestBed } from '@angular/core/testing';

import { ModalAddDashboard } from './modal-add-dashboard';

describe('ModalAddDashboard', () => {
  let service: ModalAddDashboard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModalAddDashboard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
