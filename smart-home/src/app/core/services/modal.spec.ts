import { Modal } from './modal';
import { TestBed } from '@angular/core/testing';

describe('Modal', () => {
  let service: Modal = TestBed.createComponent(Modal).componentInstance;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Modal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
