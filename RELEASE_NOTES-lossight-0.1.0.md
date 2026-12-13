# Lossight 0.1.0

Lossight™ reads a `.pcap` or `.pcapng` capture and explains what it found in plain language, with the evidence behind each finding. It runs offline on your computer; captures and reports are never uploaded.

- Offline pcap/pcapng analysis with plain-language findings, HTML and JSON reports (`--json`, `--ndjson`), `--fail-on` exit codes for scripts and CI, and an MCP server (`lossight mcp`) for AI agents.
- Free to try: a 72-hour full trial starts on first run. After that the free version shows a findings summary; a license unlocks full evidence and the HTML report.
- One license = one computer (non-transferable). Activate once with internet: `lossight license activate --key '<key>'`.
- One year of signed rule updates from the purchase date; renew for $6.99 a year at https://getpathprobe.com/rules/.
- Integrity: every program carries a signed built-in tamper check, and `lossight verify` checks that a report was not altered.
- Windows 10 and 11 (x64), Linux x64 and Linux arm64 (Raspberry Pi). No admin rights, Npcap or Wireshark needed.

Buy: https://getpathprobe.com/lossight/ (Lossight $19, PathProbe Pro + Lossight $24.99, Lab Bundle + Lossight $34.99).

## Downloads

| File | Platform |
|---|---|
| `lossight-windows-amd64.exe` | Windows 10/11 x64 |
| `lossight-linux-amd64` | Linux x64 |
| `lossight-linux-arm64` | Linux arm64 (Raspberry Pi) |
| `pathprobe-windows-amd64.exe` | PathProbe 1.3.0, Windows 10/11 x64 |
| `pathprobe-linux-amd64` | PathProbe 1.3.0, Linux x64 |
| `pathprobe-linux-arm64` | PathProbe 1.3.0, Linux arm64 |

PathProbe 1.3.0 is included for PathProbe Pro + Lossight and Lab Bundle + Lossight buyers: it is the PathProbe version that accepts the combined key. The packaged PathProbe release (zip, tar.gz, .deb) stays at 1.2.5 for now.

On Linux, make the file executable first: `chmod +x lossight-linux-amd64`.

Verify downloads with `sha256sum -c --ignore-missing SHA256SUMS` (Linux) or `Get-FileHash` (Windows). `SHA256SUMS.sig` is an Ed25519 signature over `SHA256SUMS`.

```
cf92fb6cfef0490b2dccfab0067bf4eb87e5ac8eacf954e7052603fd293bf6a4  lossight-linux-amd64
5828c459dcde140534433bf766e9e853fbf56d13dbc804420757c82769f14630  lossight-linux-arm64
76aade6e545c897c970f7890fab7986b86883b8a948c2877d9d1742f4949cbf9  lossight-windows-amd64.exe
96b9e5302e9df2be15d89f633fe4eaf2bab52a95d80cc7f3fd2472e795247ab1  pathprobe-linux-amd64
4eb49f96941f23c01270c57ec0d964f643d3c80dbdf8e90de5a76563d82a429a  pathprobe-linux-arm64
96d5594576d2decbb1a81aef22564e654fb1f071127534d335bfce15d8146a54  pathprobe-windows-amd64.exe
```

Use only on captures you are authorized to analyze.

© 2026 PathProbe. All rights reserved. Lossight and PathProbe are trademarks of PathProbe.
