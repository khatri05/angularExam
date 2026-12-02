import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quetion2Component } from './quetion2.component';

describe('Quetion2Component', () => {
  let component: Quetion2Component;
  let fixture: ComponentFixture<Quetion2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quetion2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quetion2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
