// Small bit of JavaScript so the site is not purely static HTML.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const button = document.getElementById("time-btn");
  const output = document.getElementById("time-output");
  if (button && output) {
    button.addEventListener("click", () => {
      output.textContent = "Your local time: " + new Date().toLocaleTimeString();
    });
  }
});
