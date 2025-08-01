const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalRole = document.getElementById("modal-role");
const modalBio = document.getElementById("modal-bio");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".person").forEach(person => {
  person.addEventListener("click", () => {
    modalImg.src = person.querySelector("img.pfp").src;
    modalName.textContent = person.dataset.name;
    modalRole.textContent = person.dataset.role;
    modalBio.textContent = person.dataset.bio;
    modal.classList.remove("hidden");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
