const DEFAULTS = {
  host: "127.0.0.1",
  port: 9
};

async function applySettings() {
  const stored = await chrome.storage.local.get(DEFAULTS);
  const host = String(stored.host || DEFAULTS.host).trim().replace(/^\[(.+)\]$/, "$1");
  const port = Number.parseInt(stored.port, 10);
  const validPort = Number.isInteger(port) && port >= 1 && port <= 65535 ? port : DEFAULTS.port;

  await chrome.proxy.settings.set({
    value: {
      mode: "fixed_servers",
      rules: {
        singleProxy: {
          scheme: "socks5",
          host,
          port: validPort
        }
      }
    },
    scope: "regular"
  });

  await chrome.privacy.network.webRTCIPHandlingPolicy.set({
    value: "disable_non_proxied_udp"
  });
}

chrome.runtime.onInstalled.addListener(() => {
  applySettings().catch(console.error);
});

chrome.runtime.onStartup.addListener(() => {
  applySettings().catch(console.error);
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "apply") return;
  applySettings()
    .then(() => sendResponse({ ok: true }))
    .catch((err) => sendResponse({ ok: false, error: err?.message || String(err) }));
  return true;
});
