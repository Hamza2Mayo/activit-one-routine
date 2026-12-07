// ACTIVIT ONE Routine — popup logic (v1.1.0).
// Day 1 of the month: ACTIVIT-D only. From Day 2: B12 + Multivitamin.
// Checkboxes are saved per date in local storage; nothing leaves the device.
// Also shows the next Day 1 countdown, this month's progress, a streak,
// a 14-day history, and a daily reminder setting.

(function () {
  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  var today = new Date();
  var year = today.getFullYear();
  var month = today.getMonth(); // 0-based
  var dayOfMonth = today.getDate();

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function dateKey(y, m, d) {
    return y + "-" + pad(m + 1) + "-" + pad(d);
  }
  function stepsForDay(d) {
    return d === 1 ? ["check-d"] : ["check-b12", "check-multi"];
  }

  var todayLine = document.getElementById("todayLine");
  var nextDLine = document.getElementById("nextDLine");
  var day1Section = document.getElementById("day1");
  var day2Section = document.getElementById("day2");
  var markAllBtn = document.getElementById("markAll");
  var progressLabel = document.getElementById("progressLabel");
  var streakLabel = document.getElementById("streakLabel");
  var progressFill = document.getElementById("progressFill");
  var historyStrip = document.getElementById("historyStrip");
  var reminderOn = document.getElementById("reminderOn");
  var reminderTime = document.getElementById("reminderTime");
  var reminderNote = document.getElementById("reminderNote");

  if (dayOfMonth === 1) {
    todayLine.textContent = "Today is Day 1 of the month — ACTIVIT-D day.";
    day2Section.style.display = "none";
  } else {
    todayLine.textContent =
      "Today is Day " + dayOfMonth + " of the month — B12 + Multivitamin day.";
    day1Section.style.display = "none";
  }

  // Next Day 1 (ACTIVIT-D) countdown.
  var nextD = new Date(year, month + 1, 1);
  var daysUntil = Math.round((nextD - new Date(year, month, dayOfMonth)) / 86400000);
  var whenText = daysUntil === 1
    ? "tomorrow"
    : "in " + daysUntil + " days";
  nextDLine.textContent = "Next ACTIVIT-D day: 1 " + MONTHS[nextD.getMonth()] +
    " — " + whenText + ".";

  var boxes = {
    "check-d": document.getElementById("check-d"),
    "check-b12": document.getElementById("check-b12"),
    "check-multi": document.getElementById("check-multi")
  };

  function storageKey(date, id) {
    return "checked-" + date + "-" + id;
  }

  function dayDone(saved, y, m, d) {
    return stepsForDay(d).every(function (id) {
      return !!saved[storageKey(dateKey(y, m, d), id)];
    });
  }

  function refreshProgress(saved) {
    var done = 0;
    for (var d = 1; d <= dayOfMonth; d++) {
      if (dayDone(saved, year, month, d)) done++;
    }
    progressLabel.textContent = done + " of " + dayOfMonth +
      " days done this month";
    progressFill.style.width = (dayOfMonth ? (done / dayOfMonth) * 100 : 0) + "%";

    // Streak: consecutive fully-done days ending today (this month).
    var streak = 0;
    for (var s = dayOfMonth; s >= 1; s--) {
      if (dayDone(saved, year, month, s)) streak++;
      else break;
    }
    streakLabel.textContent = streak > 1 ? streak + "-day streak" : "";

    // Last 14 days, oldest first.
    historyStrip.innerHTML = "";
    for (var back = 13; back >= 0; back--) {
      var dt = new Date(year, month, dayOfMonth - back);
      var isToday = back === 0;
      var doneDay = dayDone(saved, dt.getFullYear(), dt.getMonth(), dt.getDate());
      var dot = document.createElement("span");
      dot.className = "dot" + (doneDay ? " done" : "") + (isToday ? " today" : "");
      dot.title = MONTHS[dt.getMonth()] + " " + dt.getDate() +
        (doneDay ? " — done" : (isToday ? " — today" : " — missed"));
      historyStrip.appendChild(dot);
    }
  }

  function loadAll() {
    chrome.storage.local.get(null, function (saved) {
      // Restore today's checks.
      stepsForDay(dayOfMonth).forEach(function (id) {
        var box = boxes[id];
        if (!box) return;
        box.checked = !!saved[storageKey(dateKey(year, month, dayOfMonth), id)];
        box.closest(".step").classList.toggle("done", box.checked);
      });
      refreshProgress(saved || {});
    });
  }

  // Save on change.
  Object.keys(boxes).forEach(function (id) {
    var box = boxes[id];
    if (!box) return;
    box.addEventListener("change", function () {
      var update = {};
      update[storageKey(dateKey(year, month, dayOfMonth), id)] = box.checked;
      chrome.storage.local.set(update, function () {
        chrome.storage.local.get(null, function (saved) {
          refreshProgress(saved || {});
        });
      });
      box.closest(".step").classList.toggle("done", box.checked);
    });
  });

  // Mark all of today's steps done.
  markAllBtn.addEventListener("click", function () {
    var update = {};
    stepsForDay(dayOfMonth).forEach(function (id) {
      var box = boxes[id];
      if (!box) return;
      box.checked = true;
      box.closest(".step").classList.add("done");
      update[storageKey(dateKey(year, month, dayOfMonth), id)] = true;
    });
    chrome.storage.local.set(update, function () {
      chrome.storage.local.get(null, function (saved) {
        refreshProgress(saved || {});
      });
    });
  });

  // Reminder settings (default: on, 08:00).
  function updateReminderNote() {
    reminderNote.textContent = reminderOn.checked
      ? "Reminder on — every morning at " + (reminderTime.value || "08:00") + "."
      : "Reminders off.";
  }

  chrome.storage.local.get(["reminderOn", "reminderTime"], function (saved) {
    reminderOn.checked = saved.reminderOn !== false;
    reminderTime.value = saved.reminderTime || "08:00";
    updateReminderNote();
  });

  function saveReminder() {
    chrome.storage.local.set({
      reminderOn: reminderOn.checked,
      reminderTime: reminderTime.value || "08:00"
    }, function () {
      chrome.runtime.sendMessage({ type: "schedule-reminder" });
    });
    updateReminderNote();
  }
  reminderOn.addEventListener("change", saveReminder);
  reminderTime.addEventListener("change", saveReminder);

  loadAll();
})();
