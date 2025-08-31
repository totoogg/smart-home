import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddDashboard } from './add-dashboard';

describe('AddDashboard', () => {
  let component: AddDashboard =
      TestBed.createComponent(AddDashboard).componentInstance,
    fixture: ComponentFixture<AddDashboard> =
      TestBed.createComponent(AddDashboard);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(AddDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
