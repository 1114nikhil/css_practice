import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Var } from './var';

describe('Var', () => {
  let component: Var;
  let fixture: ComponentFixture<Var>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Var]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Var);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
