import { Edit } from './edit';
import { TestBed } from '@angular/core/testing';

describe('Edit', () => {
  let service: Edit = TestBed.createComponent(Edit).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Edit);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
