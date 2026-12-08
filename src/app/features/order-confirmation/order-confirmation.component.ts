import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { OrderService } from '../../core/services/order.service';
import { NprPricePipe } from '../../shared/npr-price.pipe';
import { OrderTotalsComponent } from '../../shared/order-totals/order-totals.component';

@Component({
  selector: 'kh-order-confirmation',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, RouterLink, NprPricePipe, OrderTotalsComponent],
  templateUrl: './order-confirmation.component.html'
})
export class OrderConfirmationComponent {
  readonly order$ = this.route.paramMap.pipe(
    map(params => this.orderService.getOrderById(params.get('id') ?? ''))
  );

  constructor(private readonly route: ActivatedRoute, private readonly orderService: OrderService) {}
}
