import type { Size } from "../types/size.types";

export interface ItemCheckoutInterface {
	id: string;
	name: string;
	quantity: number;
	price: number;
	size: Size;
	color: string;
}
