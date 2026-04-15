document.getElementById("summarize").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });

  chrome.tabs.sendMessage(
    tab.id,
    { type: "GET_CONTENT" },
    (response) => {
        if (!response || !response.content) {
      document.getElementById("result").innerText =
        "Error: Cannot access page content.";
      return;
    }
      const text = response.content.slice(0, 3000);

      // Demo Summary
      document.getElementById("result").innerText =
        "Summarized (demo): " + text.slice(0, 200);
    }
  );
});