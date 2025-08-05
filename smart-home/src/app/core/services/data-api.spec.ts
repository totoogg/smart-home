import { DataApi } from './data-api';
import { TestBed } from '@angular/core/testing';

describe('DataApi', () => {
  let service: DataApi = TestBed.createComponent(DataApi).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
