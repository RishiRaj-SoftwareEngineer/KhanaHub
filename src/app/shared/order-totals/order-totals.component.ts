import { Component, Input } from '@angular/core';

import { NprPricePipe } from '../npr-price.pipe';

@Component({
  selector: 'kh-order-totals',
  standalone: true,
  imports: [NprPricePipe],
  template: `
    <dl class="order-totals">
      <div><dt>Subtotal</dt><dd>{{ totals.subtotal | nprPrice }}</dd></div>
      <div><dt>Delivery fee</dt><dd>{{ totals.deliveryFee | nprPrice }}</dd></div>
      <div class="total-line" aria-live="polite">
        <dt>{{ estimate ? 'Estimated total' : 'Total' }}</dt><dd>{{ totals.total | nprPrice }}</dd>
      </div>
    </dl>
  `
})
export class OrderTotalsComponent {
  @Input() totals!: { subtotal: number; deliveryFee: number; total: number };
  @Input() estimate = false;
}
