const DEFAULTS = {
  host: "127.0.0.1",
  port: 9
};

const form = document.getElementById("proxy-form");
const hostInput = document.getElementById("host");
const portInput = document.getElementById("port");
const statusEl = document.getElementById("status");

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("error", isError);
}

chrome.storage.local.get(DEFAULTS).then(({ host, port }) => {
  hostInput.value = host;
  portInput.value = port;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const host = hostInput.value.trim().replace(/^\[(.+)\]$/, "$1");
  const port = Number(portInput.value);

  if (!host || /\s/.test(host)) {
    setStatus("Invalid host.", true);
    return;
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    setStatus("Port must be 1-65535.", true);
    return;
  }

  try {
    await chrome.storage.local.set({ host, port });
    const response = await chrome.runtime.sendMessage({ type: "apply" });
    if (!response?.ok) {
      setStatus(response?.error || "Failed to apply settings.", true);
      return;
    }
    setStatus(`Applied socks5://${host}:${port}`);
  } catch (err) {
    setStatus(err?.message || String(err), true);
  }
});
