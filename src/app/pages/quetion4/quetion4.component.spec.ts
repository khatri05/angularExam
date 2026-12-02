import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quetion4Component } from './quetion4.component';

describe('Quetion4Component', () => {
  let component: Quetion4Component;
  let fixture: ComponentFixture<Quetion4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quetion4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quetion4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
