import { Loading } from './loading';
import { TestBed } from '@angular/core/testing';

describe('Loading', () => {
  let service: Loading = TestBed.createComponent(Loading).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Loading);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
