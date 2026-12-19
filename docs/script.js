function showLoader(text) {
  const el = document.getElementById("loader");
  if (!el) return;
  const t = el.querySelector(".loader-text");
  if (t && text) t.textContent = text;
  el.classList.add("active");
}

function hideLoader() {
  const el = document.getElementById("loader");
  if (el) el.classList.remove("active");
}

function go() {
  const input = document.getElementById("urlInput");
  const value = (input ? input.value : "").trim();

  if (!value) {
    alert("Please enter a URL or search term");
    return;
  }

  showLoader("Loading...");
  setTimeout(() => {
    hideLoader();
    alert("Static demo mode.\n\nIn the full rp Roxy proxy this would load:\n" + value);
  }, 900);
}

function goLink(url) {
  showLoader("Opening...");
  setTimeout(() => {
    hideLoader();
    alert("Static demo mode.\n\nIn the full rp Roxy proxy this would open:\n" + url);
  }, 700);
}

const input = document.getElementById("urlInput");
if (input) {
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") go();
  });
}
