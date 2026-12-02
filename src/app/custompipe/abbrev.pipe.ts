import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'abbrev',
  standalone: true
})
export class AbbrevPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    };

    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(part => part[0].toUpperCase()+'.')
      .join('');
  }

}
