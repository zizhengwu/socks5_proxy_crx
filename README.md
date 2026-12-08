# Local SOCKS5 Proxy

Minimal Manifest V3 Chrome extension that routes browser traffic through a configurable SOCKS5 proxy and sets WebRTC IP handling to `disable_non_proxied_udp`.

- **Minimal permissions:** `proxy`, `privacy`, `storage` (no `<all_urls>` or page access).
- **Fail-closed default:** Defaults to `127.0.0.1:9` until configured.

## Install

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select this folder.

## Configure

1. In `chrome://extensions`, open **Details → Extension options** (or right-click the extension in the Extensions menu → **Options**).
2. Set the SOCKS5 **Host** and **Port** and click **Save & Apply**.

Settings are stored per Chrome profile, so you can load this same folder in multiple profiles with different ports.

## Fail-Safe Launch Flags

Launch Chrome with a blackhole proxy kill switch and local DNS lock so traffic cannot leak before the extension initializes or if it is disabled:

```bash
chrome --proxy-server="socks5://127.0.0.1:9" --host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"
```
