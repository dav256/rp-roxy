function go() {
  const input = document.getElementById("urlInput");
  const value = input.value.trim();

  if (!value) {
    alert("Please enter a URL or search term");
    return;
  }

  alert(
    "This is the static demo.\n\nIn the full rp Roxy version, this would open the site through the proxy.\n\nYou typed: " + value
  );
}

document.getElementById("urlInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    go();
  }
});
