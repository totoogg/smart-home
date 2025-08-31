import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteDashboard } from './delete-dashboard';

describe('DeleteDashboard', () => {
  let component: DeleteDashboard =
      TestBed.createComponent(DeleteDashboard).componentInstance,
    fixture: ComponentFixture<DeleteDashboard> =
      TestBed.createComponent(DeleteDashboard);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
