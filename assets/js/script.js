'use strict';



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
const setSidebarState = function (open) {
  if (!sidebar || !sidebarBtn) return;
  sidebar.classList.toggle("active", open);
  sidebarBtn.setAttribute("aria-expanded", String(open));
};

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    setSidebarState(!sidebar.classList.contains("active"));
  });

  // open the contacts panel by default on narrow screens
  const desktopMedia = window.matchMedia("(min-width: 1250px)");
  if (!desktopMedia.matches) setSidebarState(true);

  // never leave the panel stuck open when growing to the desktop layout
  const onBreakpointChange = function (event) {
    if (event.matches) setSidebarState(false);
  };

  if (desktopMedia.addEventListener) {
    desktopMedia.addEventListener("change", onBreakpointChange);
  } else if (desktopMedia.addListener) {
    desktopMedia.addListener(onBreakpointChange);
  }
}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const setSelectOpen = function (open) {
  if (!select) return;
  select.classList.toggle("active", open);
  select.setAttribute("aria-expanded", String(open));
};

if (select) {
  select.addEventListener("click", function () {
    setSelectOpen(!select.classList.contains("active"));
  });

  // close the dropdown on an outside click or Escape
  document.addEventListener("click", function (event) {
    if (!select.contains(event.target)) setSelectOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setSelectOpen(false);
  });
}

// apply a category to the cards and keep both filter controls in sync
const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {
    filterItems[i].classList.remove("active");
  }

  // force reflow to restart CSS animation
  if (filterItems.length > 0) void filterItems[0].offsetWidth;

  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === "all" || selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    }
  }

  let activeLabel = "All";

  // desktop filter buttons
  for (let i = 0; i < filterBtn.length; i++) {
    const isActive = filterBtn[i].innerText.trim().toLowerCase() === selectedValue;
    filterBtn[i].classList.toggle("active", isActive);
    filterBtn[i].setAttribute("aria-pressed", String(isActive));
    if (isActive) activeLabel = filterBtn[i].innerText;
  }

  // mobile select
  if (selectValue) selectValue.innerText = activeLabel;

  for (let i = 0; i < selectItems.length; i++) {
    const isActive = selectItems[i].innerText.trim().toLowerCase() === selectedValue;
    selectItems[i].setAttribute("aria-selected", String(isActive));
    selectItems[i].classList.toggle("active", isActive);
  }

};

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    setSelectOpen(false);
    filterFunc(this.innerText.trim().toLowerCase());
  });
}

// add event in all filter button items for large screen
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    filterFunc(this.innerText.trim().toLowerCase());
  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    const pageName = this.innerText.trim().toLowerCase();
    let matched = false;

    for (let j = 0; j < pages.length; j++) {
      const isMatch = pages[j].dataset.page === pageName;
      pages[j].classList.toggle("active", isMatch);
      if (isMatch) matched = true;
    }

    for (let j = 0; j < navigationLinks.length; j++) {
      const isActive = navigationLinks[j] === this;
      navigationLinks[j].classList.toggle("active", isActive);
      if (isActive) {
        navigationLinks[j].setAttribute("aria-current", "page");
      } else {
        navigationLinks[j].removeAttribute("aria-current");
      }
    }

    if (matched) window.scrollTo(0, 0);
  });
}
