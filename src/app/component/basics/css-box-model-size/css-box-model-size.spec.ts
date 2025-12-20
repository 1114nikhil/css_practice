import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CssBoxModelSize } from './css-box-model-size';

describe('CssBoxModelSize', () => {
  let component: CssBoxModelSize;
  let fixture: ComponentFixture<CssBoxModelSize>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CssBoxModelSize]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CssBoxModelSize);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
