import { Profile } from './profile';
import { TestBed } from '@angular/core/testing';

describe('Profile', () => {
  let service: Profile = TestBed.createComponent(Profile).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Profile);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
