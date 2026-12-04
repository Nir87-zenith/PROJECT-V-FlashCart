
// Demo order information
let order = JSON.parse(
    localStorage.getItem("flashcartOrder")
);

// Create a sample order if one doesn't exist
if (!order) {

    order = {
        id: "FC1001",
        product: "Wireless Headphones",
        status: 0
    };

    localStorage.setItem(
        "flashcartOrder",
        JSON.stringify(order)
    );
}


// Track order function
function trackOrder() {

    const enteredId =
        document.getElementById("orderId").value.trim();

    const message =
        document.getElementById("message");

    if (enteredId !== order.id) {

        message.innerText = "Order not found!";
        document.getElementById("trackingResult")
            .style.display = "none";

        return;
    }

    message.innerText = "";

    document.getElementById("trackingResult")
        .style.display = "block";

    document.getElementById("productName")
        .innerText = order.product;

    document.getElementById("orderNumber")
        .innerText = "Order ID: " + order.id;

    updateTracking();
}


// Update tracking timeline
function updateTracking() {

    const statuses = [
        "Confirmed",
        "Packed",
        "Shipped",
        "Delivered"
    ];

    for (let i = 0; i < 4; i++) {

        const step = document.getElementById(
            "step" + (i + 1)
        );

        if (i <= order.status) {
            step.classList.add("active");
        } else {
            step.classList.remove("active");
        }
    }

    document.getElementById("currentStatus")
        .innerText =
        "Current Status: " + statuses[order.status];

    document.getElementById("nextButton")
        .style.display =
        order.status === 3 ? "none" : "inline-block";
}


// Simulate next delivery status
function nextStatus() {

    if (order.status < 3) {

        order.status++;

        localStorage.setItem(
            "flashcartOrder",
            JSON.stringify(order)
        );

        updateTracking();
    }
}
