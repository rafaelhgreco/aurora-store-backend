console.log("Starting server initialization...");

import express from "express";
import { OrderController } from "./controller/order.controller";
import { OrderFacade } from "./facade/order.facade";
import { FirebaseOrderRepository } from "./repository/firebase-order.repository";
import { WhatsAppService } from "./services/whatsapp.service";
import { PlaceOrderUseCase } from "./use-case/place-order.use-case";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Dependency Injection
const orderRepository = new FirebaseOrderRepository();
const whatsappService = new WhatsAppService();
const placeOrderUseCase = new PlaceOrderUseCase(
	orderRepository,
	whatsappService,
);
const orderFacade = new OrderFacade(placeOrderUseCase);
const orderController = new OrderController(orderFacade);

// Routes
app.post("/orders", (req, res) => orderController.create(req, res));

app.get("/", (_req, res) => {
	res.send("Aurora Store Backend Running");
});

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});
