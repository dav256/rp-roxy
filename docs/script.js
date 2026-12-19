function go() {
  const input = document.getElementById("urlInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter a URL or search term");
    return;
  }

  alert(
    "Static demo mode.\n\nIn the full rp Roxy proxy this would load:\n" + value
  );
}

function goLink(url) {
  alert(
    "Static demo mode.\n\nIn the full rp Roxy proxy this would open:\n" + url
  );
}

const input = document.getElementById("urlInput");
if (input) {
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") go();
  });
}
