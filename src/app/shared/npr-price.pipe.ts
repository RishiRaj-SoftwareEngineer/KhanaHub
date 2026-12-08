import { Pipe, PipeTransform } from '@angular/core';

const number = new Intl.NumberFormat('en-NP', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});

@Pipe({ name: 'nprPrice', standalone: true })
export class NprPricePipe implements PipeTransform {
  transform(paisa: number): string {
    return 'NPR ' + number.format(paisa / 100);
  }
}
