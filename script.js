function selectTransport(type) {
  document.getElementById("transportType").value = type;
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const type = document.getElementById("transportType").value || "Not Selected";
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const date = document.getElementById("date").value;
  const people = document.getElementById("people").value;

  const card = `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="card shadow booking-card">
        <div class="card-body">
          <h5>${type} Booking</h5>
          <p><strong>From:</strong> ${from}</p>
          <p><strong>To:</strong> ${to}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>People:</strong> ${people}</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("cardsContainer").innerHTML += card;

  this.reset();
});