function bookNow(pkg, price) {
  document.getElementById("package").value = pkg;
  document.getElementById("price").value = price;
}

document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: name.value,
    email: email.value,
    package: package.value,
    price: price.value,
    payment: payment.value
  };

  // WhatsApp
  if (data.payment === "whatsapp") {
    const msg = `Booking:
Name: ${data.name}
Package: ${data.package}
Price: KES ${data.price}`;
    window.open(`https://wa.me/254768936660?text=${encodeURIComponent(msg)}`);
    return;
  }

  // Card
  if (data.payment === "card") {
    const res = await fetch("http://localhost:5000/create-checkout-session", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });
    const session = await res.json();
    window.location = session.url;
    return;
  }

  // Arrival
  await fetch("http://localhost:5000/book", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data)
  });

  alert("Booking saved. Pay on arrival.");
});