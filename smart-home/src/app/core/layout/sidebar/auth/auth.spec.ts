import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Auth } from './auth';

describe('Auth', () => {
  let component: Auth = TestBed.createComponent(Auth).componentInstance,
    fixture: ComponentFixture<Auth> = TestBed.createComponent(Auth);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auth],
    }).compileComponents();

    fixture = TestBed.createComponent(Auth);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
