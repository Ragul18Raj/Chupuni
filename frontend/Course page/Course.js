/* ===== Course filter: subject pills + search box ===== */
const searchInput = document.querySelector("#course-search");
const categoryPills = [...document.querySelectorAll(".category-pill")];
const courseCards = [...document.querySelectorAll(".course-card")];
const emptyState = document.querySelector("#empty-state");
let currentCategory = "all";

function filterCourses(category = currentCategory) {
  currentCategory = category;
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  categoryPills.forEach((pill) => {
    const isActive = pill.dataset.category === category;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });

  courseCards.forEach((card) => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLowerCase();
    const isVisible = matchesCategory && searchableText.includes(query);

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => filterCourses(pill.dataset.category));
});

searchInput.addEventListener("input", () => filterCourses());

/* ===== Enrollment pop-up (opens from each "Explore" button) ===== */
const modal = document.querySelector("#enrollment-modal");
const enrollmentForm = document.querySelector("#enrollment-form");
const courseSelect = document.querySelector("#enrollment-course");
const formSuccess = document.querySelector("#form-success");
const closeModalButton = document.querySelector(".modal-close");
const successCloseButton = document.querySelector(".success-close");
let previousFocus = null;

function openEnrollment(courseName = "") {
  previousFocus = document.activeElement;
  enrollmentForm.hidden = false;
  formSuccess.hidden = true;
  enrollmentForm.reset();
  courseSelect.value = courseName;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#student-name").focus();
}

function closeEnrollment() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

document.querySelectorAll(".enroll-link").forEach((button) => {
  button.addEventListener("click", () => openEnrollment(button.dataset.course));
});

closeModalButton.addEventListener("click", closeEnrollment);
successCloseButton.addEventListener("click", closeEnrollment);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeEnrollment();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeEnrollment();
});

enrollmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enrollmentForm.reportValidity()) return;

  enrollmentForm.hidden = true;
  formSuccess.hidden = false;
  formSuccess.focus();
});

/* ===== "Continue learning" button shows a small message ===== */
const toast = document.querySelector("#toast");
let toastTimeout;

document.querySelectorAll(".continue-button").forEach((button) => {
  button.addEventListener("click", () => {
    toast.textContent = `You're ready to continue ${button.dataset.course}.`;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  });
});
