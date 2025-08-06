import { LocalStorage } from './local-storage';
import { TestBed } from '@angular/core/testing';

describe('LocalStorage', () => {
  let service: LocalStorage =
    TestBed.createComponent(LocalStorage).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
