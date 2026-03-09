var urlInput = document.getElementById("url");
var saveBtn = document.getElementById("save");
var status = document.getElementById("status");

chrome.storage.local.get("url", function (data) {
  urlInput.value = data.url;
});

saveBtn.addEventListener("click", function () {
  chrome.storage.local.set({ url: urlInput.value }, function () {
    status.style.display = "block";
    setTimeout(function () {
      status.style.display = "none";
    }, 2000);
  });
});
