const sidebar = document.querySelector("#right-sidebar");
const sidebarToggle = document.querySelector("#sidebar-toggle");
const narrowLayout = window.matchMedia("(max-width: 900px)");

function syncSidebarState() {
  const isExpanded = narrowLayout.matches
    ? sidebar.classList.contains("is-expanded")
    : !sidebar.classList.contains("is-collapsed");

  sidebarToggle.setAttribute("aria-expanded", String(isExpanded));
  sidebarToggle.setAttribute(
    "aria-label",
    isExpanded ? "Collapse navigation" : "Expand navigation"
  );
}

sidebarToggle.addEventListener("click", () => {
  if (narrowLayout.matches) {
    sidebar.classList.toggle("is-expanded");
  } else {
    sidebar.classList.toggle("is-collapsed");
  }
  syncSidebarState();
});

narrowLayout.addEventListener("change", () => {
  sidebar.classList.remove("is-expanded", "is-collapsed");
  syncSidebarState();
});

const searchInput = document.querySelector("#course-search");
const categoryFilter = document.querySelector("#category-filter");
const categoryPills = [...document.querySelectorAll(".category-pill")];
const courseCards = [...document.querySelectorAll(".course-card")];
const emptyState = document.querySelector("#empty-state");

function filterCourses(category) {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  categoryPills.forEach((pill) => {
    const isActive = pill.dataset.category === category;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });
  categoryFilter.value = category;

  courseCards.forEach((card) => {
    const matchesCategory =
      category === "all" || card.dataset.category === category;
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLowerCase();
    const matchesQuery = searchableText.includes(query);
    const isVisible = matchesCategory && matchesQuery;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => filterCourses(pill.dataset.category));
});

categoryFilter.addEventListener("change", () => {
  filterCourses(categoryFilter.value);
});

searchInput.addEventListener("input", () => {
  filterCourses(categoryFilter.value);
});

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

document.querySelectorAll("[data-open-enrollment]").forEach((button) => {
  button.addEventListener("click", () => openEnrollment());
});

document.querySelectorAll("[data-course]:not(.continue-button)").forEach((button) => {
  button.addEventListener("click", () => openEnrollment(button.dataset.course));
});

closeModalButton.addEventListener("click", closeEnrollment);
successCloseButton.addEventListener("click", closeEnrollment);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeEnrollment();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeEnrollment();

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

enrollmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enrollmentForm.reportValidity()) return;

  enrollmentForm.hidden = true;
  formSuccess.hidden = false;
  formSuccess.focus();
});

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

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat(
  undefined,
  { weekday: "long", month: "long", day: "numeric", year: "numeric" }
)
  .format(new Date())
  .toUpperCase();

syncSidebarState();
