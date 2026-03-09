chrome.storage.local.get("url", function (data) {
  document.location.href = data.url;
});
