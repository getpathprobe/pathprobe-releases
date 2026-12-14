# Lossight 0.2.0

Lossight™ reads a `.pcap` or `.pcapng` capture and explains what it found in plain language, with the evidence behind each finding. It runs offline on your computer; captures and reports are never uploaded.

## What's new in 0.2.0

- **Weak or outdated encryption, per client.** TLS version and cipher suite, visible TLS 1.2 certificate problems, and old SSH algorithms (diffie-hellman-group1-sha1, arcfour). TLS 1.3 certificates are hidden by the protocol, so Lossight says "Not guessed" instead of guessing. QUIC ClientHellos are analyzed too.
- **Cleartext logins spotted.** Telnet, FTP, HTTP Basic, SNMP v1/v2c and POP3/IMAP without STARTTLS are flagged by their traffic pattern, not by port alone. Passwords and community strings are never copied into the report.
- **Streaming and UDP gaps.** RTP sequence gaps, duplicates, reordering and jitter, MPEG-TS continuity errors, and timing gaps on steady UDP streams. `--seq-field` lets you force the sequence type, before or after the capture file name.
- **TCP and QUIC trouble.** Retransmissions, duplicate ACKs, zero windows, resets, failed handshakes, and QUIC version negotiation, Retry and unanswered Initials. Capture-offload segments are not miscounted as retransmissions.
- **`lossight mac update`** downloads the IEEE vendor list on your own computer so MAC addresses show their maker. Without it Lossight says "vendor unknown".
- **Windows file properties** now show Lossight 0.2.0, company PathProbe.
- Free and expired-trial copies still show finding counts only; a license unlocks full evidence and the HTML report. Nothing about licensing, price or activation changed.

PathProbe 1.3.0 is rebuilt in this release for PathProbe Pro + Lossight and Lab Bundle + Lossight buyers. Same version number, same combined-key behavior.

Buy: https://getpathprobe.com/lossight/ (Lossight $19, PathProbe Pro + Lossight $24.99, Lab Bundle + Lossight $34.99).

## Downloads

Windows 10 and 11 (x64): `lossight-windows-amd64.exe`. Linux x64: `lossight-linux-amd64`. Linux arm64 (Raspberry Pi): `lossight-linux-arm64`. PathProbe 1.3.0 files are named `pathprobe-…` with the same suffixes. On Linux, make the file executable first: `chmod +x lossight-linux-amd64`.

Verify downloads with `sha256sum -c --ignore-missing SHA256SUMS` (Linux) or `Get-FileHash` (Windows). `SHA256SUMS.sig` is an Ed25519 signature over `SHA256SUMS`.

```
80adbbb247f2bf4db6faa2712ac69616751c0790a327fc6a552c35fda9238ff9  lossight-linux-amd64
4602c45692ed23c956f374a93615885f375733d53f7b700256c52bc3cbac3122  lossight-linux-arm64
248d495bd342718021f2351ec2abb463168beae9076ad8e0a12dfa3958676064  lossight-windows-amd64.exe
c31f5aa060ea8c8b39d4eb23e2fe2d0f99c04255e4170057bc3590994ce6691c  pathprobe-linux-amd64
6d68a9f2a6900aff6248585593e4fc316e02ff52ca821bf7eeedc6ef8d0140b8  pathprobe-linux-arm64
e13826d1fb1f3414d0ea7dc2ae5afec4eb3b3a7f11d9e7c1dace0a16505212c9  pathprobe-windows-amd64.exe
61d2b5d2f1d9a0e474de1ca751e8c822d9c855e33b2d20d6a420c4833c9930d6  BUILD-INFO.txt
```

Lossight 0.1.0 stays available at https://github.com/getpathprobe/pathprobe-releases/releases/tag/lossight-v0.1.0.

Use only on captures you are authorized to analyze.

© 2026 PathProbe. All rights reserved. Lossight and PathProbe are trademarks of PathProbe.
