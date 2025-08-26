import { DashboardState } from './dashboard-state';
import { TestBed } from '@angular/core/testing';

describe('DashboardState', () => {
  let service: DashboardState =
    TestBed.createComponent(DashboardState).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardState);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
