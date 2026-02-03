/**
 * Basic Firewall Setup - Interactive Demo
 * This script listens to the service toggles and updates:
 * 1. The connection lines in the diagram (green = allowed, red = blocked)
 * 2. The summary text (Allowed: ... / Blocked: ...)
 */

// Map each service id to its display name (for summary)
var serviceNames = {
  http: "HTTP",
  https: "HTTPS",
  ssh: "SSH",
  ftp: "FTP"
};

// Get all toggle checkboxes
var toggles = document.querySelectorAll(".service-toggle");

// Run when the page has finished loading
document.addEventListener("DOMContentLoaded", function () {

  // Add a change listener to each toggle
  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener("change", function () {
      updateAll();
    });
  }

  // Set initial state (all blocked)
  updateAll();
});

/**
 * Update the diagram and summary based on current toggle values.
 */
function updateAll() {
  updateDiagram();
  updateSummary();
}

/**
 * For each service, set the connection line and status to "allowed" or "blocked".
 */
function updateDiagram() {
  var serviceIds = ["http", "https", "ssh", "ftp"];

  for (var i = 0; i < serviceIds.length; i++) {
    var serviceId = serviceIds[i];
    var checkbox = document.getElementById("toggle-" + serviceId);
    var lineEl = document.getElementById("line-" + serviceId);
    var statusEl = document.getElementById("status-" + serviceId);

    if (!checkbox || !lineEl || !statusEl) continue;

    var isAllowed = checkbox.checked;

    if (isAllowed) {
      lineEl.classList.remove("blocked");
      lineEl.classList.add("allowed");
      lineEl.title = "Allowed";
      statusEl.textContent = "✓ Allowed";
      statusEl.classList.remove("blocked");
      statusEl.classList.add("allowed");
    } else {
      lineEl.classList.remove("allowed");
      lineEl.classList.add("blocked");
      lineEl.title = "Blocked";
      statusEl.textContent = "✗ Blocked";
      statusEl.classList.remove("allowed");
      statusEl.classList.add("blocked");
    }
  }
}

/**
 * Build the lists of allowed and blocked services and show them in the summary.
 */
function updateSummary() {
  var allowed = [];
  var blocked = [];
  var serviceIds = ["http", "https", "ssh", "ftp"];

  for (var i = 0; i < serviceIds.length; i++) {
    var serviceId = serviceIds[i];
    var checkbox = document.getElementById("toggle-" + serviceId);
    var name = serviceNames[serviceId];

    if (checkbox && checkbox.checked) {
      allowed.push(name);
    } else {
      blocked.push(name);
    }
  }

  var allowedEl = document.getElementById("allowed-list");
  var blockedEl = document.getElementById("blocked-list");

  if (allowedEl) {
    allowedEl.textContent = allowed.length > 0 ? allowed.join(", ") : "(none)";
  }
  if (blockedEl) {
    blockedEl.textContent = blocked.length > 0 ? blocked.join(", ") : "(none)";
  }
}
