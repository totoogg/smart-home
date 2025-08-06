import { Auth } from './auth';
import { TestBed } from '@angular/core/testing';

describe('Auth', () => {
  let service: Auth = TestBed.createComponent(Auth).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
