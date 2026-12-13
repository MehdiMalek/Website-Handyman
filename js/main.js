"use strict";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const menuToggle = $(".menu-toggle");
const primaryNav = $("#primary-menu");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  primaryNav.classList.toggle("is-open", open);
}
menuToggle.addEventListener("click", () =>
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true"),
);

const subToggle = $(".submenu-toggle");
const subItem = subToggle.closest(".has-submenu");

function setSubmenu(open) {
  subToggle.setAttribute("aria-expanded", String(open));
  subItem.classList.toggle("is-open", open);
}
subToggle.addEventListener("click", () =>
  setSubmenu(subToggle.getAttribute("aria-expanded") !== "true"),
);

primaryNav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    setSubmenu(false);
    setMenu(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  setSubmenu(false);
  setMenu(false);
});
document.addEventListener("click", (e) => {
  if (!subItem.contains(e.target)) setSubmenu(false);
});
window.matchMedia("(min-width: 960px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

const form = $(".quote-form");
const message = $("#form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const firstInvalid = $$("input, textarea", form).find(
    (field) => !field.checkValidity() || !field.value.trim(),
  );
  if (firstInvalid) {
    message.dataset.state = "error";
    message.textContent = "Please fill in all fields with valid information.";
    firstInvalid.focus();
    return;
  }
  message.dataset.state = "success";
  message.textContent = "Thank you! Your quote request has been received.";
  form.reset();
});

$("#year").textContent = new Date().getFullYear();
