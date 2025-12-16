const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


document.querySelectorAll(".nav-links li a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});



document.querySelectorAll(".btn.book-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    let packageCard = btn.closest(".package-card");
    let packageName = packageCard.querySelector("h3").textContent;
    let packagePrice = packageCard.querySelector(".price").textContent;

    
    document.getElementById("booking").style.display = "block";

    
    document.getElementById("package").value = packageName;
    document.getElementById("price").value = packagePrice;

    
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

// Form submission
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let packageName = document.getElementById("package").value;
  let packagePrice = document.getElementById("price").value;

  
  saveBooking(packageName, packagePrice);

  
  let message = ` Thank you, ${name}! Your booking for "${packageName}" at ${packagePrice} has been received.`;
  document.getElementById("confirmationMessage").textContent = message;
  document.getElementById("confirmationMessage").style.display = "block";

  
  document.getElementById("bookingForm").reset();
  document.getElementById("package").value = packageName;
  document.getElementById("price").value = packagePrice;

  // Show bookings section
  document.getElementById("bookings").style.display = "block";
  showBookings();
});

// Save booking into localStorage
function saveBooking(name, price) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push({ package: name, cost: price, date: new Date().toLocaleString() });
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

// Show booking history
function showBookings() {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  let bookingList = document.getElementById("booking-list");
  bookingList.innerHTML = "";

  if (bookings.length === 0) {
    bookingList.innerHTML = "<li>No bookings yet.</li>";
    return;
  }

  bookings.forEach((b, index) => {
    let li = document.createElement("li");
    li.textContent =` ${b.package} - ${b.cost} (Booked on ${b.date})`;

    let cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.style.marginLeft = "10px";
    cancelBtn.onclick = function() {
      cancelBooking(index);
    };

    li.appendChild(cancelBtn);
    bookingList.appendChild(li);
  });
}

// Cancel booking
function cancelBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1); // remove 1 booking
  localStorage.setItem("bookings", JSON.stringify(bookings));
  showBookings(); 
}