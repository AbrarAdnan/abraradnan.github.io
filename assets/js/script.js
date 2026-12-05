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



// avatar lightbox variables
const avatarBtn = document.querySelector("[data-avatar-btn]");
const avatarLightbox = document.querySelector("[data-avatar-lightbox]");
const avatarCloseBtns = document.querySelectorAll("[data-avatar-close]");

// avatar lightbox: open on click, close via X, backdrop or Escape
if (avatarBtn && avatarLightbox) {

  let lastFocused = null;

  const setLightboxOpen = function (open) {
    avatarLightbox.classList.toggle("active", open);
    avatarLightbox.setAttribute("aria-hidden", String(!open));
    avatarBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("avatar-lightbox-open", open);

    if (open) {
      lastFocused = document.activeElement;
      const closeBtn = avatarLightbox.querySelector(".avatar-lightbox-close");
      if (closeBtn) closeBtn.focus();
    } else if (lastFocused && lastFocused.focus) {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  avatarBtn.addEventListener("click", function () {
    setLightboxOpen(true);
  });

  for (let i = 0; i < avatarCloseBtns.length; i++) {
    avatarCloseBtns[i].addEventListener("click", function () {
      setLightboxOpen(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && avatarLightbox.classList.contains("active")) {
      setLightboxOpen(false);
    }
  });

  // keep focus inside the dialog while it is open
  avatarLightbox.addEventListener("keydown", function (event) {
    if (event.key !== "Tab") return;

    const focusable = avatarLightbox.querySelectorAll("button, [href], img[tabindex]");
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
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
