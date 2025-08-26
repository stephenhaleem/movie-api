function getQuote() {
  const url = "https://api.quotable.io/random";

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      document.getElementById("quoteText").textContent = `"${data.content}"`;
      document.getElementById("quoteAuthor").textContent = `— ${data.author}`;
    })
    .catch((error) => {
      console.error("❌ Error fetching quote:", error);
      document.getElementById("quoteText").textContent =
        "Could not fetch quote. Please try again.";
      document.getElementById("quoteAuthor").textContent = "";
    });
}
