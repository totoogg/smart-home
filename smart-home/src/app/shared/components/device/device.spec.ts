import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Device } from './device';

describe('Device', () => {
  let component: Device = TestBed.createComponent(Device).componentInstance,
    fixture: ComponentFixture<Device> = TestBed.createComponent(Device);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Device],
    }).compileComponents();

    fixture = TestBed.createComponent(Device);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
