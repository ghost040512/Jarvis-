# Cain Safety Definition

In this project, **safe** means Cain is local-first, user-controlled, and limited to actions that do not silently risk your device, accounts, files, or privacy.

## Safe self-upgrades

A safe Cain upgrade pack is JSON data only. It may add:

- Catchphrases
- Jokes
- Tips
- Simple text commands and text responses

A safe upgrade pack must not:

- Run JavaScript or native code
- Download or install programs by itself
- Change operating-system settings
- Read private files without the user choosing a file
- Add hidden API keys, tokens, or credentials
- Contact non-local servers

## Safe Abel compatibility

The Abel bridge is safe when it stays local. Cain only allows Abel endpoints whose host is:

- `localhost`
- `127.0.0.1`
- `::1`

Cain sends a simple local message payload and expects a simple local reply. It does not send API keys.

## Safe device management

Cain can show and request browser-approved features such as:

- Network status
- Storage estimate
- Battery status when supported
- Notifications after permission
- Screen wake lock after permission/support
- Clipboard copy after user action/support

Cain cannot safely manage protected system areas from a web/PWA app, including:

- Installed apps
- Passwords
- Private files
- OS security settings
- Background surveillance
- Silent system changes

## Safe desktop pet mode

Desktop pet mode is safe when it:

- Shows a local transparent pet window
- Lets the user close it
- Lets the user toggle click-through
- Does not log keystrokes
- Does not record the screen
- Does not access private files

## User control rule

Cain should ask or require a direct user action before importing files, enabling notifications, enabling wake lock, using the Abel bridge, copying to clipboard, or opening desktop pet mode.
