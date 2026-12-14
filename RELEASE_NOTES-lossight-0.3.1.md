# Lossight 0.3.1

Lossight™ reads a `.pcap` or `.pcapng` capture and explains what went wrong in plain language, with the packet evidence behind every finding. It runs offline on your own computer, and captures and reports are never uploaded. It's one program file for Windows 10/11 and Linux x64/arm64 (Raspberry Pi). It needs no admin rights, no Npcap and no Wireshark.

## What's new in 0.3.1

- **MCP input with a leading UTF-8 BOM now works.** Some Windows PowerShell setups put an invisible byte-order mark in front of the first line they pipe to a program. `lossight mcp` now skips it, so agents and scripts that start the server from PowerShell get a normal reply on the first request. Nothing else about the MCP tools changed.
- Otherwise a version-only update: same detection engine, same rules, same licensing, same price. Windows file properties now read 0.3.1.

### Still in this release line (new in 0.3.0)

- **Capture compare: find where packets got lost.** `lossight compare A.pcap B.pcap` reports **missing packets**, **added delay** and **TTL changes** between two captures of the same traffic.
- **Indexed find on huge captures.** `lossight index FILE` writes a `.lsidx` index and `lossight find` jumps straight to packets from any finding.
- **Path health with an explainable score**, injected-RST and tamper detection, fewer false alarms, and a "How we spotted it / What to do" on every finding.

## Built for AI agents and automation

`lossight mcp` is a local stdio MCP server. These are its working tools:
`capture_summary`, `capture_findings`, `capture_vantage`, `capture_udp_gaps`, `capture_jitter`, `capture_crypto`, `capture_compare`, `find_packets`, `mac_vendor_lookup`, `rules_status`, `list_modules`, `run_profile`, `check_policy`.
All tools are read-only. `--json`, `--ndjson` and `--fail-on` exit codes let CI pipelines and agents gate on findings.

## Trust and integrity

- **Signed rule updates.** Detection rules arrive as signed rule packs. `lossight verify` confirms that a report was not altered.
- **Signed downloads.** `SHA256SUMS` lists every file, and `SHA256SUMS.sig` is an Ed25519 signature over it. Release builds also check themselves at startup and refuse to run if modified.

## Free trial and paid features

A full 72-hour trial starts the first time you run Lossight. No email or card is needed. **Compare, find, index, and the MCP tools `capture_compare` and `find_packets` need a paid Lossight license; the trial refuses them.** Free and expired-trial copies show finding counts only. A license unlocks the full evidence and the HTML report.

## Pricing (one-time, no subscription)

- **Lossight: $19.** The launch price is **$14.99** with code **LOSSIGHTLAUNCH**, applied automatically by the buy link.
- **PathProbe Pro + Lossight: $24.99** (one key for both)
- **Lab Bundle + Lossight: $34.99** (PathProbe Pro + JackedIN + Lossight)
- **Rule-update renewal: $6.99 a year.** Lossight keeps working after the first year; only new rule packs stop.

One license works on one computer. Buy: https://getpathprobe.com/lossight/

Licensing, activation and existing keys are unchanged. The PathProbe 1.4.0 files are included in this release for PathProbe Pro + Lossight and Lab Bundle + Lossight buyers (the same files as the PathProbe 1.4.0 release).

## Downloads

- Windows 10 and 11 (x64): `lossight-windows-amd64.exe`
- Linux x64: `lossight-linux-amd64`
- Linux arm64 (Raspberry Pi): `lossight-linux-arm64`

PathProbe 1.4.0 files are named `pathprobe-…` with the same suffixes. On Linux, run `chmod +x lossight-linux-amd64` first.

Verify downloads with `sha256sum -c --ignore-missing SHA256SUMS` (Linux) or `Get-FileHash` (Windows). See VERIFY.md.

```
4db89b313861bf3e1f10bf5164f118657a2781bbdc0b1fe4de3aa3d598012800  lossight-linux-amd64
e4cdc301505ed4955f65a43d507d63ec3021922cc575845e424d6bb01a5ca7f1  lossight-linux-arm64
66a74f710bb1cd3e50266acb2a059fd9945e5284a6e7b0c61e31fc37a8b3a037  lossight-windows-amd64.exe
7778cc37693d709b308f05c6f2ec34708ccb37c5687c1032ddb5294cf42d94d3  pathprobe-linux-amd64
4209862907cf2dba4b5f9841f77a4e45bae3a9c8068fb407a5ad476d8499221f  pathprobe-linux-arm64
eeb8f25c624c298fb3308d38a8c592c0da98ba6b08c28286de97255060e9b0ef  pathprobe-windows-amd64.exe
b0cf9f4f1c500dfeae303e59b3dddfa11bd91ff5cf3889b7cfc1594d43db3a88  BUILD-INFO.txt
26d05e2b1256f9a4a91d2a4551775a0184723868a9cd2138f0415050092d30d4  VERIFY.md
d236e3c4df6f5d0444c34fcacbeee168aeecd84ce9da2552ff6a0a03a7bdb84f  lossight.desktop
ba7152f339f3d66381d37f5a3f990c6d13b7974b1738a65255d82dbaa8fe78b5  lossight-256.png
5364f72579b9252e69e9793b3cad34bf21e4e0266b4ee352dd1897c99f0ddd5a  lossight-512.png
```

Earlier releases: [0.2.0](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.2.0) and [0.1.0](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.1.0).

Use only on captures you are authorized to analyze.

Copyright Lossight/PathProbe. All rights reserved. Lossight and PathProbe are trademarks of PathProbe.
