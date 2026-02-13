let submit = document.querySelector(".submit-btn");
let imageInput = document.querySelector(".imageInput");
let fullName = document.getElementById("fullName");
let email = document.getElementById("email");
let github = document.getElementById("github");
let ticketcontainer = document.querySelector(".ticket-container");
let container = document.querySelector(".container");

submit.addEventListener("click", function (e) {
  e.preventDefault();
  let ticketcontainer = document.querySelector(".ticket-container");
  let container = document.querySelector(".container");
  let box = document.createElement("div");
  box.innerHTML = ` <header class="success-header">
        <div class="logo">
          <img src="assets/images/logo-full.svg" class="logo" />
        </div>
        <h1>
          Congrats, <span class="highlight">${fullName.value}</span> Your ticket
          is ready.
        </h1>
        <p>
          We've emailed your ticket to
          <span class="highlight-email">${email.value}</span> and will send
          updates in the run up to the event.
        </p>
      </header>

      <div class="ticket">
        <div class="ticket-content">
          <div class="ticket-header">
            <div class="ticket-logo">
              <img src="assets/images/logo-full.svg" alt="" />
            </div>
            <p class="ticket-date">Jan 31, 2025 / Austin, TX</p>
          </div>

          <div class="ticket-user">
            <img src="assets/images/image-avatar.jpg" class="user-avatar" />
            <div class="user-info">
              <h3>${fullName.value}</h3>
              <div class="github-handle">
                <img src="assets/images/icon-github.svg" alt="GitHub" />
                <span>${github.value}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="ticket-stub">
          <span class="ticket-number">#01609</span>
        </div>
      </div>`;

  ticketcontainer.appendChild(box);
  container.style.display = "none";
  let img = document.querySelector(".user-avatar");
  if (imageInput.files.length > 0) {
    let file = imageInput.files[0];
    let imageURL = URL.createObjectURL(file);
    img.setAttribute("src", imageURL);
    console.log(imageURL);
  }
});
