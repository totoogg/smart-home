import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddCard } from './add-card';

describe('AddCard', () => {
  let component: AddCard = TestBed.createComponent(AddCard).componentInstance,
    fixture: ComponentFixture<AddCard> = TestBed.createComponent(AddCard);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AddCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
