// Brand Snapshot — Service Worker (background)
// Minimal for now. Can be extended for caching, badge updates, etc.

chrome.runtime.onInstalled.addListener(() => {
  console.log("Brand Snapshot extension installed.");
});
