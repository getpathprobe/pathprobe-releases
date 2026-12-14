# PathProbe 1.4.0

**PathProbe is a command-line (CLI) tool with no GUI.** Use Command Prompt or PowerShell on Windows and a terminal on Linux.

## What's new in 1.4.0

- **Outside-in view.** `pathprobe outside-in TARGET --from LOCATION` runs an opt-in ping or traceroute from a public vantage point through Globalping's public API, so you can compare what the internet sees with what you see. The command is free; `--json` is Pro. No API token is required. The target is sent to Globalping's public network and the help and output say so.
- **Hop timeline.** `pathprobe timeline` repeats traceroute samples and writes one self-contained HTML report with a per-hop latency trace, loss, min, average, max, jitter and the worst hop. IP addresses and hostnames are masked in the HTML unless you pass `--no-redact`. The command is free; `--json` is Pro.
- **MCP tool safety.** Every `pathprobe mcp` tool is classified read-only or active. `tools/list` sets readOnlyHint, destructiveHint and openWorldHint, and each description has a Safety line. `pathprobe mcp --read-only` (or `PATHPROBE_MCP_READ_ONLY=1`) hides active tools and refuses them if called. The new tools `outside_in` and `hop_timeline` are active tools.
- **MCP fixes.** The one-time welcome no longer goes to standard output for `pathprobe mcp` (it goes to standard error, and the first-run marker is still recorded), so the very first JSON-RPC stream is clean. On Windows, `pathprobe mcp` now reads standard input reliably from a PowerShell 5.1 pipe, from a file redirect and from hosts with no console. A leading UTF-8 byte order mark, which Windows code page 65001 pipes write, is skipped for both newline JSON and Content-Length framing. A plain Pro license without the AI edition is now told to upgrade; the Lab Bundle sentence only appears for a Lab Bundle license.
- **Lossight post-quantum SSH detection.** Lossight's passive SSH parser reads the key-exchange list and reports `post-quantum hybrid KEX supported` when it sees mlkem768x25519-sha256 or sntrup761x25519-sha512 (including the @openssh.com names). When the list was read and those names are missing, the finding says they are absent. No authentication attempt is made. It appears in the text report, the JSON document and the `capture_crypto` MCP tool.

The **72-hour free Pro trial** is unchanged: a computer with no license gets 72 hours of full Pro. No email and no card. After 72 hours the tier is Free. An activated Pro key is unchanged.

**One purchase, one license, one computer, non-transferable.** Activate with `pathprobe license activate --key PP1....` while online. Activating again on that same computer is allowed. A second computer is refused. There is no deactivate or transfer command.

**One-time purchase. Your Pro license includes free updates for all 1.x releases. Major new versions (such as 2.0) may require a new license.** A key bought for any 1.x release still activates on 1.4.0.

Buy Pro: https://getpathprobe.com/#pricing

## Downloads

- `pathprobe_1.4.0_amd64.deb`, `pathprobe_1.4.0_arm64.deb` for Ubuntu 22.04 / 24.04 and Debian 12 and newer
- `pathprobe-1.4.0-linux-amd64.tar.gz`, `pathprobe-1.4.0-linux-arm64.tar.gz` for other Linux distributions
- `PathProbe-1.4.0-windows-amd64.zip` for Windows 10/11 x64, portable (Npcap required)
- `SHA256SUMS` checksums for the files in this release, and `SHA256SUMS.sig` an Ed25519 signature over it
- `TAP-GUIDE.md`, `tap-guide.svg`, `tap-guide.png` inline tap guide

Verify with `sha256sum -c SHA256SUMS` (Linux) or `Get-FileHash` (Windows). `SHA256SUMS.sig` is a signature over the bytes of `SHA256SUMS` made with the PathProbe release integrity key.

## Known limits

- The Windows program is **not code-signed**; SmartScreen may show an "unknown publisher" warning. Choose More info, then Run anyway.
- **Npcap** must be installed separately on Windows (it cannot be bundled).
- Linux timeline and traceroute need root or `cap_net_raw` (the .deb sets it for you).
- The linux/arm64 build is the same source as amd64.
