import { z } from "zod";

export const PlaceOrderSchema = z.object({
	name: z.string(),
	telephoneNumber: z.string(),
	city: z.string(),
	address: z.string().optional(),
	abandonedCart: z.boolean().optional(),
	items: z
		.array(
			z.object({
				id: z.string(),
				name: z.string(),
				quantity: z.number(),
				price: z.number(),
				size: z.string(), // TODO: Use enum/litieral validation if needed
				color: z.string(),
			}),
		)
		.min(1, "O pedido deve conter pelo menos um item"),
});
