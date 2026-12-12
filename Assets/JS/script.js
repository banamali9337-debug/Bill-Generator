const roomRates = { Silver: 1000, Gold: 1500, Premium: 2000 };
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const roomSelect = document.getElementById("get_roomtype");

roomSelect.addEventListener("change", () => {
    const rate = roomRates[roomSelect.value];
    document.getElementById("show_rate_hint").textContent = rate ? `${currency.format(rate)} per night` : "Select a room type";
});

function HBG() {
    // 1. Get all values from the input fields
    const name_val = document.getElementById("get_name").value;
    const num_val = document.getElementById("get_num").value;
    const age_val = document.getElementById("get_age").value;
    const addr_val = document.getElementById("get_addr").value;
    const gender_val = document.getElementById("get_gender").value;
    const roomtype_val = document.getElementById("get_roomtype").value;
    const days_val = Number(document.getElementById("get_days").value);

    if (!name_val.trim() || !num_val.trim() || !age_val || !addr_val.trim() ||
        !gender_val || !roomRates[roomtype_val] || !Number.isInteger(days_val) || days_val < 1) {
        alert("Please complete all fields and enter at least 1 day.");
        return;
    }

    if (!/^\d{10}$/.test(num_val)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // 2. Display basic text details
    document.getElementById("show_name").textContent = name_val;
    document.getElementById("show_num").textContent = num_val;
    document.getElementById("show_age").textContent = age_val;
    document.getElementById("show_addr").textContent = addr_val;
    document.getElementById("show_gender").textContent = gender_val;
    document.getElementById("show_roomtype").textContent = roomtype_val;
    document.getElementById("show_booking_id").textContent = `HBG-${Date.now().toString().slice(-8)}`;
    document.getElementById("show_booking_date").textContent = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date());

    // 3. Calculate amounts based on room type
    const rate = roomRates[roomtype_val];

    const base_amount = days_val * rate;
    const gst_amount = base_amount * 0.18;
    const total_amount = base_amount + gst_amount;

    // 4. Display the calculated amounts
    document.getElementById("show_booking_amt").textContent = currency.format(base_amount);
    document.getElementById("show_gst").textContent = currency.format(gst_amount);
    document.getElementById("show_total").textContent = currency.format(total_amount);
    document.getElementById("print_button").hidden = false;
}
