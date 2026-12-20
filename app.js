"use strict";

// Kept strictly 1:1 with frame-src in _headers.
const ALLOWED_EMBED_PROVIDERS = Object.freeze({
  youtube: Object.freeze({
    label: "YouTube",
    hostname: "www.youtube-nocookie.com",
    pathPrefix: "/embed/"
  })
});

function validateEmbedUrl(rawUrl, providerKey) {
  const provider = ALLOWED_EMBED_PROVIDERS[providerKey];
  if (!provider || !rawUrl) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== provider.hostname ||
      !parsed.pathname.startsWith(provider.pathPrefix) ||
      parsed.pathname.length <= provider.pathPrefix.length
    ) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function mountFacade(container, statusEl) {
  if (!container || container.dataset.state === "loaded") {
    return container ? container.querySelector("iframe") : null;
  }

  const providerKey = (container.dataset.provider || "").trim().toLowerCase();
  const provider = ALLOWED_EMBED_PROVIDERS[providerKey];
  const providerLabel = provider ? provider.label : "media";
  const validatedUrl = validateEmbedUrl(container.dataset.embedUrl, providerKey);
  const embedTitle = (container.dataset.embedTitle || "").trim() || `Embedded ${providerLabel} player`;

  if (!validatedUrl) {
    if (statusEl) {
      statusEl.textContent = "Unable to load the embedded player. Please use the direct link below.";
    }
    return null;
  }

  const iframe = document.createElement("iframe");
  iframe.src = validatedUrl;
  iframe.title = embedTitle;
  iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.loading = "eager";

  container.dataset.state = "loaded";
  container.replaceChildren(iframe);

  if (statusEl) {
    statusEl.textContent = `Embedded ${providerLabel} player loaded.`;
  }

  iframe.focus();
  return iframe;
}

function initReleasePage() {
  const mediaSection = document.getElementById("media");
  const facade = document.querySelector(".media-facade");
  const statusEl = document.querySelector(".media-facade__status");
  const trigger = facade ? facade.querySelector(".media-facade__trigger") : null;
  const heroCta = document.querySelector('[data-action="jump-to-media"]');

  if (trigger && facade) {
    trigger.addEventListener("click", () => {
      mountFacade(facade, statusEl);
    });
  }

  if (heroCta && mediaSection && facade) {
    heroCta.addEventListener("click", (event) => {
      event.preventDefault();

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      mediaSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });

      const target =
        facade.dataset.state === "loaded"
          ? facade.querySelector("iframe")
          : facade.querySelector(".media-facade__trigger");

      if (target) {
        target.focus({ preventScroll: true });
      }
    });
  }
}

initReleasePage();
