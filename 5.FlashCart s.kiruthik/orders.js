const ORDER_STORAGE_KEY = "flashCartOrders";
const ORDER_STEPS = ["Confirmed", "Packed", "Shipped", "Delivered"];

function getOrders() {
    const saved = sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (saved === null) { return []; }

    const orders = JSON.parse(saved);
    if (!Array.isArray(orders)) {
        throw new TypeError("Saved orders must be an array.");
    }
    return orders;
}

function saveOrder(order) {
    const orders = getOrders().filter(function (item) { return item.id !== order.id; });
    orders.unshift(order);
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

function getOrder(orderId) {
    return getOrders().find(function (order) { return order.id === orderId; });
}

function newOrderId() {
    let id;
    do {
        id = "FC" + String(Date.now()).slice(-8) + String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    } while (getOrder(id));
    return id;
}

function createOrder(items, totals, deliveryDetails, deliveryType) {
    if (!Array.isArray(items) || items.length === 0) {
        throw new TypeError("An order must contain at least one item.");
    }

    const createdAt = new Date().toISOString();
    const order = {
        id: newOrderId(),
        items: items.map(function (item) {
            return {
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                variant: item.variant || "",
                variantLabel: item.variantLabel || ""
            };
        }),
        totals: {
            subtotal: totals.subtotal,
            discount: totals.discount,
            delivery: totals.delivery,
            total: totals.total,
            coupon: totals.coupon || ""
        },
        deliveryDetails: {
            name: deliveryDetails.name,
            email: deliveryDetails.email,
            phone: deliveryDetails.phone,
            address: deliveryDetails.address,
            city: deliveryDetails.city,
            pin: deliveryDetails.pin
        },
        deliveryType: deliveryType,
        status: ORDER_STEPS[0],
        history: [{ status: ORDER_STEPS[0], at: createdAt }],
        createdAt: createdAt
    };

    saveOrder(order);
    return order;
}

function setOrderStatus(order, status) {
    if (!order) { throw new Error("Order not found."); }
    if (!ORDER_STEPS.includes(status) && status !== "Cancelled" && status !== "Return requested") {
        throw new TypeError("Unsupported order status.");
    }

    order.status = status;
    order.history.push({ status: status, at: new Date().toISOString() });
    saveOrder(order);
}

document.addEventListener("click", function (event) {
    const link = event.target.closest && event.target.closest("[data-logout]");
    if (!link) { return; }

    try {
        sessionStorage.removeItem(ORDER_STORAGE_KEY);
        localStorage.removeItem(ORDER_STORAGE_KEY);
    } catch (error) {
        event.preventDefault();
        window.alert("Could not clear this session's order data. Please try logging out again.");
        console.error("Failed to clear session orders on logout.", error);
    }
});
