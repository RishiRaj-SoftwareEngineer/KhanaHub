import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';

import { Customer } from '../../core/models/customer.interface';
import { Order } from '../../core/models/order.interface';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { NprPricePipe } from '../../shared/npr-price.pipe';
import { OrderTotalsComponent } from '../../shared/order-totals/order-totals.component';

const requiredText = [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)];

@Component({
  selector: 'kh-checkout',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, ReactiveFormsModule, RouterLink, InputTextModule, NprPricePipe, OrderTotalsComponent],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnDestroy {
  @ViewChild('checkoutForm') private formElement?: ElementRef<HTMLFormElement>;

  readonly addressFields = [
    { key: 'province', label: 'Province', autocomplete: 'address-level1' },
    { key: 'district', label: 'District', autocomplete: 'address-level3' },
    { key: 'city', label: 'City', autocomplete: 'address-level2' },
    { key: 'area', label: 'Neighborhood', autocomplete: 'address-level4' },
    { key: 'street', label: 'Street address', autocomplete: 'address-line1' }
  ] as const;

  readonly form = this.formBuilder.group({
    fullName: ['', requiredText],
    phone: ['', [Validators.required, Validators.pattern(/^\+?(?:[ .()-]*\d){7,15}$/)]],
    email: ['', [Validators.email, Validators.maxLength(254)]],
    fulfillmentType: this.formBuilder.control<Order['fulfillmentType']>('delivery'),
    address: this.formBuilder.group({
      province: ['', requiredText],
      district: ['', requiredText],
      city: ['', requiredText],
      area: ['', requiredText],
      street: ['', requiredText],
      landmark: ['', Validators.maxLength(120)],
      deliveryInstructions: ['', Validators.maxLength(300)]
    })
  });

  submitting = false;
  submitError = '';
  savedOrder: Order | undefined;

  private readonly fulfillment = this.form.controls.fulfillmentType.valueChanges.subscribe(method => {
    const address = this.form.controls.address;
    if (method === 'delivery') {
      address.enable({ emitEvent: false });
    } else {
      address.disable({ emitEvent: false });
    }
  });

  constructor(
    private readonly formBuilder: NonNullableFormBuilder,
    readonly cart: CartService,
    private readonly orderService: OrderService,
    private readonly router: Router
  ) {}

  ngOnDestroy(): void {
    this.fulfillment.unsubscribe();
  }

  get isDelivery(): boolean {
    return this.form.controls.fulfillmentType.value === 'delivery';
  }

  placeOrder(): void {
    if (this.submitting || this.savedOrder) {
      return;
    }
    const items = this.cart.getCart();
    if (!items.length) {
      return;
    }
    this.submitError = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.submitError = 'Check the highlighted fields to continue.';
      this.formElement?.nativeElement.querySelector<HTMLElement>('.field .ng-invalid')?.focus();
      return;
    }

    this.submitting = true;
    const values = this.form.getRawValue();
    const stamp = Date.now();
    const customer: Customer = {
      id: 'customer-' + stamp,
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim()
    };
    const delivery = values.address;
    const address: Order['address'] = this.isDelivery ? {
      id: 'address-' + stamp,
      province: delivery.province.trim(),
      district: delivery.district.trim(),
      city: delivery.city.trim(),
      area: delivery.area.trim(),
      street: delivery.street.trim(),
      landmark: delivery.landmark.trim(),
      deliveryInstructions: delivery.deliveryInstructions.trim()
    } : null;

    try {
      this.savedOrder = this.orderService.createOrder(customer, address, items, values.fulfillmentType);
    } catch {
      this.submitting = false;
      this.submitError = 'We couldn’t save the order in this browser. Your cart is still available.';
      return;
    }

    this.cart.clearCart();
    // The saved-order link also remains available if client-side navigation is interrupted.
    void this.router.navigate(['/order-confirmation', this.savedOrder.id]).catch(() => false);
  }
}
