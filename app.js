require("dotenv").config();

const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Restaurant Management System is Running...");
});

// View All Orders
app.get("/orders", (req, res) => {

    let orders = [];

    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }

    res.json(orders);

});

// Add Order
app.post("/orders", (req, res) => {

    const { orderId, customerName, foodItem, quantity } = req.body;

    if (!orderId || !customerName || !foodItem || !quantity) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    let orders = [];

    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }

    orders.push({
        orderId,
        customerName,
        foodItem,
        quantity,
        status: "Pending"
    });

    fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

    res.json({
        message: "Order Added Successfully"
    });

});

// Search Order
app.get("/orders/:id", (req, res) => {

    let orders = [];

    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }

    const order = orders.find(o => o.orderId == req.params.id);

    if (!order) {
        return res.status(404).json({
            message: "Order Not Found"
        });
    }

    res.json(order);

});

// Update Order Status
app.put("/orders/:id", (req, res) => {

    let orders = [];

    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }

    const order = orders.find(o => o.orderId == req.params.id);

    if (!order) {
        return res.status(404).json({
            message: "Order Not Found"
        });
    }

    order.status = req.body.status;

    fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

    res.json({
        message: "Order Status Updated"
    });

});

// Delete Order
app.delete("/orders/:id", (req, res) => {

    let orders = [];

    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }

    const newOrders = orders.filter(o => o.orderId != req.params.id);

    fs.writeFileSync("orders.json", JSON.stringify(newOrders, null, 2));

    res.json({
        message: "Order Deleted Successfully"
    });

});

app.listen(process.env.PORT, () => {
    console.log(`Server Running at http://localhost:${process.env.PORT}`);
});