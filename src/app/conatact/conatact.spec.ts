import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Conatact } from './conatact';

describe('Conatact', () => {
  let component: Conatact;
  let fixture: ComponentFixture<Conatact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Conatact],
    }).compileComponents();

    fixture = TestBed.createComponent(Conatact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
