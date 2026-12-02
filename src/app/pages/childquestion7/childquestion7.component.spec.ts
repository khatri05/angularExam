import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Childquestion7Component } from './childquestion7.component';

describe('Childquestion7Component', () => {
  let component: Childquestion7Component;
  let fixture: ComponentFixture<Childquestion7Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Childquestion7Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Childquestion7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
