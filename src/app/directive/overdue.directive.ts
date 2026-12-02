import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appOverdue]',
  standalone: true
})
export class OverdueDirective implements OnChanges{
  @Input('appOverdue') dueDate: string | Date = '';
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    const isOverdue = this.checkIfOverdue(this.dueDate);

    if (isOverdue) {
      this.renderer.setStyle(this.el.nativeElement, 'color', 'red');
      this.renderer.setStyle(this.el.nativeElement, 'font-weight', '600');
    }else {
      this.renderer.removeStyle(this.el.nativeElement, 'color');
      this.renderer.removeStyle(this.el.nativeElement, 'font-weight');
    }
  }

  private checkIfOverdue(dateValue: string | Date): boolean {
    if (!dateValue) {
      return false;
    }

    const due = new Date(dateValue);
    if (isNaN(due.getTime())) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set time to midnight for accurate comparison
    due.setHours(0, 0, 0, 0); // Set time to midnight for accurate comparison

    return due < today;
  }
}
