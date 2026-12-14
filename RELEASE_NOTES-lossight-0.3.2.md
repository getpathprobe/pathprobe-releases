# Lossight 0.3.2

Lossight™ reads a `.pcap` or `.pcapng` capture and explains what went wrong in plain language, with the packet evidence behind every finding. It runs offline on your own computer, and captures and reports are never uploaded. It's one program file for Windows 10/11 and Linux x64/arm64 (Raspberry Pi). It needs no admin rights, no Npcap and no Wireshark.

## What's new in 0.3.2

- **A shorter, clearer terminal report.** Repeated findings are now grouped into one line each with a count and the affected hosts (for example "HIGH ×24 FTP credential in cleartext"), the summary comes first, and the advice appears once per finding type. The weak-crypto section is one short line (it fits 80 columns); the full per-host list is still in `--verbose`, `--html` and `--json`. Counts use the right singular ("1 client", "1 finding").
- **Telnet counts clients only.** The Telnet and other cleartext host counts no longer include the server that answered. `--json` marks those findings with `server_excluded`. Nothing else in the JSON changed.
- **Signed Windows builds.** `lossight-windows-amd64.exe` (and the bundled `pathprobe-windows-amd64.exe`) are Authenticode-signed with a trusted timestamp. At startup they check the signature offline, with no network call and no extra steps, and refuse to run a copy whose signature was removed or tampered with. Linux builds keep the built-in self-check.
- Same detection engine, rules, licensing and price. Existing keys keep working.

### Still in this release line (new in 0.3.1 and 0.3.0)

- **MCP input with a leading UTF-8 BOM works** (PowerShell pipes), added in 0.3.1.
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

Licensing, activation and existing keys are unchanged. The PathProbe 1.4.0 program files are included in this release for PathProbe Pro + Lossight and Lab Bundle + Lossight buyers (rebuilt from the 1.4.0 source and tested with this release; the Windows file is signed).

## Downloads

- Windows 10 and 11 (x64): `lossight-windows-amd64.exe`
- Linux x64: `lossight-linux-amd64`
- Linux arm64 (Raspberry Pi): `lossight-linux-arm64`

PathProbe 1.4.0 files are named `pathprobe-…` with the same suffixes. On Linux, run `chmod +x lossight-linux-amd64` first.

Verify downloads with `sha256sum -c --ignore-missing SHA256SUMS` (Linux) or `Get-FileHash` (Windows). See VERIFY.md. The Windows files are also Authenticode-signed: right-click the file, Properties, Digital Signatures.

```
e1e27f19e6f9cc78285fdfd7313ab349c70e9997cb11f640d92627dd0360201e  lossight-linux-amd64
6953b5505258a67f455c64030fa55031bac0a3e126253f59e0b6c18877afbe58  lossight-linux-arm64
61aff3df1fe8d5d6fe02fbdbf9b40af4531b34bd950d10044fc4d15e5e75df00  lossight-windows-amd64.exe
92954965a5404c06e5af4de28a985567446425cb879532ad9bb7c0ecbdad7d8b  pathprobe-linux-amd64
1285fad0ee037feb9b33e9082e40959db079b60d5a851d89e9df912d5389331c  pathprobe-linux-arm64
36b22fb756d6f18e9c4ef02a91743fa64e40fb8ddec443b77738a0d11cd78035  pathprobe-windows-amd64.exe
3371e26324c04c9fecb196ff85a011220b2c2f86a151a9f7e02365d30b4c2e1b  BUILD-INFO.txt
26d05e2b1256f9a4a91d2a4551775a0184723868a9cd2138f0415050092d30d4  VERIFY.md
d236e3c4df6f5d0444c34fcacbeee168aeecd84ce9da2552ff6a0a03a7bdb84f  lossight.desktop
ba7152f339f3d66381d37f5a3f990c6d13b7974b1738a65255d82dbaa8fe78b5  lossight-256.png
5364f72579b9252e69e9793b3cad34bf21e4e0266b4ee352dd1897c99f0ddd5a  lossight-512.png
```

Earlier releases: [0.3.1](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.3.1), [0.3.0](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.3.0), [0.2.0](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.2.0) and [0.1.0](https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.1.0).

Use only on captures you are authorized to analyze.

Copyright Lossight/PathProbe. All rights reserved. Lossight and PathProbe are trademarks of PathProbe.

