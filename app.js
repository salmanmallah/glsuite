(function () {
  "use strict";

  const downloadBtn = document.getElementById("download-btn");
  const downloadLabel = document.getElementById("download-label");
  const versionBadge = document.getElementById("version-badge");
  const checksumVersion = document.getElementById("checksum-version");
  const fileMeta = document.getElementById("file-meta");
  const releaseNotes = document.getElementById("release-notes");
  const shaValue = document.getElementById("sha256-value");
  const downloadNotice = document.getElementById("download-notice");
  const copyStatus = document.getElementById("copy-status");
  const lightbox = document.getElementById("lightbox");
  const previewTrigger = document.getElementById("preview-trigger");
  const zoomBtn = document.getElementById("zoom-btn");
  const lightboxClose = document.getElementById("lightbox-close");

  function applyManifest(data) {
    if (!data || typeof data !== "object") return;
    const version = typeof data.version === "string" && data.version ? data.version.replace(/^v/i, "") : "1.8.4";
    const sizeMb = typeof data.sizeBytes === "number" && data.sizeBytes > 0
      ? (data.sizeBytes / (1024 * 1024)).toFixed(1)
      : "201.4";

    if (typeof data.downloadUrl === "string" && (
      data.downloadUrl.startsWith("https://github.com/salmanmallah/glsuite/") ||
      data.downloadUrl.startsWith("https://github.com/salmanmallah/GL-Suite-Plus-Releases/")
    )) {
      downloadBtn.href = data.downloadUrl;
    }
    downloadLabel.textContent = "Download Setup (v" + version + ")";
    versionBadge.textContent = "v" + version + " Latest Release";
    checksumVersion.textContent = "v" + version;
    fileMeta.textContent = "GL-Suite-Plus-Setup.exe (" + sizeMb + " MB) | Windows 10/11 64-bit | 100% Free";

    if (typeof data.sha256 === "string" && /^[0-9a-fA-F]{64}$/.test(data.sha256)) {
      shaValue.textContent = data.sha256.toUpperCase();
    }
    if (typeof data.notes === "string" && data.notes.trim()) {
      releaseNotes.textContent = data.notes.trim();
    }
  }

  fetch("./latest.json", { cache: "no-store" })
    .then(function (res) { return res.ok ? res.json() : null; })
    .then(function (json) { if (json) applyManifest(json); })
    .catch(function () {});

  if (downloadBtn && downloadNotice) {
    downloadBtn.addEventListener("click", function () {
      downloadNotice.hidden = false;
    });
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-copy-target");
      var el = targetId ? document.getElementById(targetId) : null;
      if (!el || !navigator.clipboard) return;

      var text = el.textContent.trim();
      navigator.clipboard.writeText(text).then(function () {
        var prev = btn.textContent;
        btn.textContent = "Copied";
        if (copyStatus) copyStatus.textContent = "Copied to clipboard.";
        window.setTimeout(function () {
          btn.textContent = prev;
        }, 1600);
      }).catch(function () {
        if (copyStatus) copyStatus.textContent = "Select the text manually to copy.";
      });
    });
  });

  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (previewTrigger) previewTrigger.focus();
  }

  if (previewTrigger) previewTrigger.addEventListener("click", openLightbox);
  if (zoomBtn) zoomBtn.addEventListener("click", openLightbox);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (ev) {
      if (ev.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
