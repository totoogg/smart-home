import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sensor } from './sensor';

describe('Sensor', () => {
  let component: Sensor = TestBed.createComponent(Sensor).componentInstance,
    fixture: ComponentFixture<Sensor> = TestBed.createComponent(Sensor);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sensor],
    }).compileComponents();

    fixture = TestBed.createComponent(Sensor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
