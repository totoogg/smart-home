import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Layout } from './layout';

describe('Layout', () => {
  let component: Layout = TestBed.createComponent(Layout).componentInstance,
    fixture: ComponentFixture<Layout> = TestBed.createComponent(Layout);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
    }).compileComponents();

    fixture = TestBed.createComponent(Layout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
