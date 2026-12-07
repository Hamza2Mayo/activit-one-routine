// ACTIVIT ONE Routine — service worker (v1.1.0).
// Shows the current routine day on the toolbar icon badge:
// Day 1 -> "D1", Day 2 onwards -> "D2+".
// Schedules the daily morning reminder notification.
// No network, no tracking, nothing leaves the device.

function updateBadge() {
  var day = new Date().getDate();
  chrome.action.setBadgeText({ text: day === 1 ? "D1" : "D2+" });
  chrome.action.setBadgeBackgroundColor({ color: "#c9a227" });
}

function scheduleReminder() {
  chrome.storage.local.get(["reminderOn", "reminderTime"], function (saved) {
    var on = saved.reminderOn !== false; // default: on
    chrome.alarms.clear("daily-reminder", function () {
      if (!on) return;
      var time = saved.reminderTime || "08:00";
      var parts = time.split(":");
      var now = new Date();
      var when = new Date(
        now.getFullYear(), now.getMonth(), now.getDate(),
        parseInt(parts[0], 10) || 8, parseInt(parts[1], 10) || 0, 0, 0
      );
      if (when.getTime() <= now.getTime()) {
        when = new Date(when.getTime() + 24 * 60 * 60 * 1000);
      }
      chrome.alarms.create("daily-reminder", {
        when: when.getTime(),
        periodInMinutes: 1440
      });
    });
  });
}

chrome.alarms.onAlarm.addListener(function (alarm) {
  if (alarm.name !== "daily-reminder") return;
  var day = new Date().getDate();
  var message = day === 1
    ? "ACTIVIT-D day — take the full 20 mL bottle with a meal."
    : "ACTIVIT B12 before breakfast, then ACTIVIT Multivitamin after breakfast.";
  chrome.notifications.create("activit-reminder", {
    type: "basic",
    iconUrl: "icons/icon128.png",
    title: "ACTIVIT ONE Routine",
    message: message
  });
});

chrome.runtime.onMessage.addListener(function (msg) {
  if (msg && msg.type === "schedule-reminder") scheduleReminder();
});

chrome.runtime.onInstalled.addListener(function () {
  updateBadge();
  scheduleReminder();
});
chrome.runtime.onStartup.addListener(function () {
  updateBadge();
  scheduleReminder();
});
