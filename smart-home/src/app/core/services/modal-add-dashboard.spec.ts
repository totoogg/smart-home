import { ModalAddDashboard } from './modal-add-dashboard';
import { TestBed } from '@angular/core/testing';

describe('ModalAddDashboard', () => {
  let service: ModalAddDashboard =
    TestBed.createComponent(ModalAddDashboard).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModalAddDashboard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
