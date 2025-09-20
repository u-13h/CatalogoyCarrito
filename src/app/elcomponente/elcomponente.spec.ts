import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Elcomponente } from './elcomponente';

describe('Elcomponente', () => {
  let component: Elcomponente;
  let fixture: ComponentFixture<Elcomponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Elcomponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Elcomponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
