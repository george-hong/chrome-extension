chrome.scripting.registerContentScripts([{
    id: "content",
    js: ["content.js"],
    persistAcrossSessions: false,
    matches: ["<all_urls>"],
    runAt: "document_start",
  }])
  .then(() => console.log("registration complete"))
  .catch((err) => console.warn("unexpected error", err))