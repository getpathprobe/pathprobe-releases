# PathProbe 1.2.5

**PathProbe is a command-line (CLI) tool with no GUI.** Use Command Prompt or PowerShell on Windows and a terminal on Linux.

## What's new in 1.2.5

- **Linux tar.gz install fixed.** The tar.gz instructions now install `pathprobe.integrity` next to the binary, and the README has an Uninstall section. If the sidecar is missing, a release build now says `pathprobe.integrity not found next to the binary; reinstall both files (see README)` and exits with an error. A sidecar that is present but does not match is still refused as damaged or modified.
- **Pro works for your normal user after `sudo` activation.** `sudo pathprobe license activate` also saves a private copy of the license (mode 0600, owned by you) in the config folder of the user who ran sudo, so plain `pathprobe` shows Pro without sudo. If that copy goes missing, the next sudo run restores it from a still-valid system license with no new activation request. The system license stays root-only.
- **Windows README matches the portable zip.** The Windows zip is portable: there is no installer and no Start menu entry. Unzip it, keep `pathprobe.exe` and `pathprobe.integrity` together, and run it from Command Prompt or PowerShell. `pathprobe.exe` is not code-signed.

The **72-hour free Pro trial** from 1.2.3 is unchanged: a computer with no license gets 72 hours of full Pro, including the inline tap and impairment. No email and no card. After 72 hours the tier is Free. The trial start is stored on the computer, so deleting the user folder does not restart the clock. An activated Pro key is unchanged.

**One purchase, one license, one computer, non-transferable.** Activate with `pathprobe license activate --key PP1....` while online. Activating again on that same computer is allowed. A second computer is refused. There is no deactivate or transfer command.

**One-time purchase. Your Pro license includes free updates for all 1.x releases. Major new versions (such as 2.0) may require a new license.** A key bought for any 1.x release still activates on 1.2.5.

Buy Pro: https://getpathprobe.com/#pricing

## Downloads

| File | For |
| --- | --- |
| `pathprobe_1.2.5_amd64.deb`, `pathprobe_1.2.5_arm64.deb` | Ubuntu 22.04 / 24.04, Debian 12 and newer |
| `pathprobe-1.2.5-linux-amd64.tar.gz`, `pathprobe-1.2.5-linux-arm64.tar.gz` | Other Linux distributions |
| `PathProbe-1.2.5-windows-amd64.zip` | Windows 10/11 x64 portable (Npcap required) |
| `SHA256SUMS` | Checksums for the files in this release |
| `TAP-GUIDE.md`, `tap-guide.svg`, `tap-guide.png` | Inline tap guide |

Verify with `sha256sum -c SHA256SUMS` (Linux) or `Get-FileHash` (Windows).

## Known limits

- The Windows program is **not code-signed**; SmartScreen may show an "unknown publisher" warning. Choose More info, then Run anyway.
- **Npcap** must be installed separately on Windows (it cannot be bundled).
