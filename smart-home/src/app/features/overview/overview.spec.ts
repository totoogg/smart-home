import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Overview } from './overview';

describe('Overview', () => {
  let component: Overview = TestBed.createComponent(Overview).componentInstance,
    fixture: ComponentFixture<Overview> = TestBed.createComponent(Overview);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Overview],
    }).compileComponents();

    fixture = TestBed.createComponent(Overview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
