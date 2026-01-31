import type { ItemCheckoutInterface } from "../interfaces/item-checkout.interface";
import type {
	CheckoutStatus,
	StatusIntention,
} from "../types/checkout-status.types";

export class OrderEntity {
	constructor(
		public readonly id: string,
		public readonly customerName: string,
		public readonly customerPhone: string,
		public readonly items: ItemCheckoutInterface[],
		public status: CheckoutStatus,
		public statusIntention: StatusIntention,
		public readonly createdAt: Date,
		public readonly abandonedCart: boolean = false,
	) { }
}
