# PathProbe — release downloads

PathProbe is a **command-line network test tool**. It has **no graphical interface**; every feature runs from a terminal (Linux shell or an Administrator Command Prompt / PowerShell on Windows).

This repository contains **release binaries and documentation only**. Source code is not published here.

Website: https://getpathprobe.com · Support: service@getpathprobe.com

Follow: [X @BTBTchannel](https://x.com/BTBTchannel) · [YouTube: Been There, Built That](https://www.youtube.com/@BeenThere.BuiltThat)

## Download

Get the latest version from the [Releases page](https://github.com/getpathprobe/pathprobe-releases/releases/latest).

| Platform | File |
|---|---|
| Debian/Ubuntu x86_64 | `pathprobe_1.4.0_amd64.deb` |
| Debian/Ubuntu arm64 / Raspberry Pi | `pathprobe_1.4.0_arm64.deb` |
| Linux x86_64 (generic) | `pathprobe-1.4.0-linux-amd64.tar.gz` |
| Linux arm64 / Raspberry Pi | `pathprobe-1.4.0-linux-arm64.tar.gz` |
| Windows 10/11 x64 portable | `PathProbe-1.4.0-windows-amd64.zip` |

## Install

**Debian / Ubuntu**
```sh
sudo apt install ./pathprobe_1.4.0_amd64.deb
pathprobe --help
```

**Other Linux**
```sh
tar xzf pathprobe-1.4.0-linux-amd64.tar.gz
sudo install pathprobe-1.4.0-linux-amd64/pathprobe /usr/local/bin/
sudo install -m 0644 pathprobe-1.4.0-linux-amd64/pathprobe.integrity /usr/local/bin/pathprobe.integrity
pathprobe --help
```
Keep `pathprobe` and `pathprobe.integrity` in the same folder. A release build will not run without its `pathprobe.integrity`.
Raw-socket features need root, or `sudo setcap cap_net_raw,cap_net_admin+ep $(command -v pathprobe)`.

**Windows**
Unzip `PathProbe-1.4.0-windows-amd64.zip` to a folder and keep `pathprobe.exe` and `pathprobe.integrity` together. This is a portable zip: there is no installer and no Start menu entry. Open Command Prompt or PowerShell in that folder and run `.\pathprobe.exe --help`. Features that touch the network adapters need an **Administrator** terminal.
DHCP simulation, scan and capture require [Npcap](https://npcap.com/#download) installed in "WinPcap API-compatible Mode" (not bundled). `pathprobe.exe` is not code-signed, so SmartScreen may warn.

## Verify checksums
```sh
sha256sum -c SHA256SUMS --ignore-missing
```
Windows PowerShell: `Get-FileHash .\PathProbe-1.4.0-windows-amd64.zip -Algorithm SHA256` and compare with `SHA256SUMS`.

## What's new in 1.4.0
- Outside-in view: `pathprobe outside-in TARGET --from LOCATION` runs an opt-in ping or traceroute from a public vantage point through Globalping. Free; `--json` is Pro.
- Hop timeline: `pathprobe timeline` writes one self-contained HTML report with per-hop latency, loss, jitter and the worst hop. IPs and hostnames are masked unless `--no-redact`. Free; `--json` is Pro.
- MCP: every tool is marked read-only or active (`pathprobe mcp --read-only` hides the active ones); fixes for the first-run welcome on stdout, Windows PowerShell 5.1 pipes, UTF-8 byte-order marks, and the plain-Pro AI-edition message.
- Lossight reports post-quantum hybrid SSH key exchange support from a capture.

## Also in 1.2.5
- The Linux tar.gz instructions now install `pathprobe.integrity` next to the binary and include an uninstall section. A release build with the sidecar file missing now says `pathprobe.integrity not found next to the binary; reinstall both files (see README)` and exits with an error, instead of only saying the copy is damaged.
- `sudo pathprobe license activate` also saves a private copy of the license (mode 0600) in the config folder of the user who ran sudo, so plain `pathprobe` shows Pro without sudo. A later sudo run restores a missing user copy from a still-valid system license, with no new activation request. The system license file stays root-only.
- The Windows README describes the portable zip: no installer, no Start menu entry, and `pathprobe.exe` is not code-signed.

## Also in 1.2.4
Inline tap impairment (Pro, Linux and Raspberry Pi only): `pathprobe tap impair` applies named profiles (`lossy-wifi`, `satellite`, `congested-wan`, `flaky-link`) or `--rate`, `--dup`, and `--reorder`. `--for` auto-reverts; `tap impair --status` and `--clear` are free. Defaults stay `eth1` upstream and `eth2` downstream. `tap reset` now unmanages and restores NetworkManager state and accepts `--mgmt`. Every command checks the signed `pathprobe.integrity` manifest at startup; a damaged copy is refused. Guide: https://getpathprobe.com/tap-guide.html

## Also in 1.2.3
A computer with no license gets 72 hours of full Pro, including the inline tap and live `dhcp run --json`. No email and no card. `license status` shows the time left. After 72 hours the tier is Free and says `Trial ended, buy Pro $9.99`. The trial start is stored on the computer (`/var/lib/pathprobe/trial.json` on Linux, `C:\ProgramData\PathProbe` on Windows), so deleting the user folder does not restart the clock. An activated Pro key is unchanged.

## Also in 1.2.2
Inline tap (Pro, Linux and Raspberry Pi only; not in the Windows build): `pathprobe tap` bridges two USB NICs into a transparent bridge with no IP address, captures to pcapng or streams live to Wireshark, and `tap reset` restores the NICs. Guide with the connection diagram and commands: https://getpathprobe.com/tap-guide.html (also `TAP-GUIDE.md` in this release).

## Also in 1.2.1
The run log now keeps full MAC and IP addresses so you can see your own results later. The new free `pathprobe log share` command writes a scrubbed copy (MACs and real IPs removed; 192.0.2.x-style documentation addresses kept) for support tickets and forum posts. License keys, passwords, and webhook/ntfy URLs are never saved in the log, including webhook URLs passed to `schedule install --webhook`.

Also in 1.2: `dhcp run` JSON/NDJSON output, a run log, an MCP server for AI agents, scheduled profile runs with ntfy and webhook alerts, NetBox/Nautobot inventory, and CLI polish. Pro includes live `dhcp run --json` events, the new `--json` on target/static/dhcp release/stop/profile, MCP, and scheduled alerts. Free includes the nine JSON commands from 1.1.3, the dhcp run final summary, the run log, and inventory. 1.1.3 seats stay Pro on the same computer; a 1.1.2 key needs a one-time online activation.

## Free vs Pro
- **Free ($0):** all core commands (DHCP, interfaces, env, scan, link, internet, whoami, traceroute, static addressing, and target); DHCP simulation up to 5 clients; none or a single 802.1Q tag; packet capture (pcapng); core RFC/IEEE standards checks; JSON on interfaces, env, link, internet, whoami, traceroute, scan, dhcp status, and license status; the dhcp run final summary; the run log; NetBox/Nautobot inventory; examples command.
- **Pro ($9.99 one-time):** everything in Free, plus up to 1,000 DHCP clients, QinQ (stacked VLAN tags), saved profiles with export, extra standards checks, live `dhcp run --json` events, `--json` on target/static/dhcp release/stop/profile, the MCP server, scheduled runs with alerts, and the Linux/Raspberry Pi inline tap including impairment. One license = one computer, non-transferable (one-time online activation: `pathprobe license activate --key PP1....`).

Buy Pro at https://getpathprobe.com/#pricing (Paddle checkout).

## Documentation
`README` and `EXAMPLES` are included in each download and installed with the packages.
Watch the tutorials on YouTube: https://www.youtube.com/@BeenThere.BuiltThat

## Responsible use
Only use PathProbe on networks you own or are authorized to test.

## License
Proprietary; see [LICENSE](LICENSE). © 2026 PathProbe.
