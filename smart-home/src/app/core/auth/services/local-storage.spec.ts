import { TestBed } from '@angular/core/testing';
import { TokenStorage } from './local-storage';

describe('TokenStorage', () => {
  let service: TokenStorage =
    TestBed.createComponent(TokenStorage).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
