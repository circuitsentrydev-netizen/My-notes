# My Notes

A mobile note-taking app built with Expo, React Native, TypeScript, React Navigation and AsyncStorage.

## Features

### User accounts
- Register with email, username and password
- Sign in with saved credentials
- Protected navigation for authenticated users
- Update profile details

### Notes
- Create, view, edit and delete notes
- Organise notes into Work, Study and Personal categories
- Browse all notes or filter by category
- Search note titles and content
- Sort notes by date added
- Save notes locally with AsyncStorage

## Requirements

- Node.js LTS
- npm
- Expo Go installed on your iPhone
- Your computer and iPhone connected to the same Wi-Fi network for LAN development

## Install

Clone the repository and install its dependencies:

```bash
git clone https://github.com/circuitsentrydev-netizen/My-notes.git
cd My-notes
npm install
```

## Run on an iPhone

The default start command uses Expo's LAN connection. This avoids depending on the hosted tunnel service.

```bash
npm start
```

When the QR code appears:

1. Open Expo Go on your iPhone.
2. Confirm the phone and computer are on the same Wi-Fi network.
3. Scan the QR code shown in the terminal.

If Metro has stale cached data, restart with:

```bash
npm run start:clear
```

### If the iPhone cannot connect

- Keep the Expo terminal running.
- Check that both devices are on the same Wi-Fi network.
- Allow Node.js through Windows Defender Firewall on Private networks.
- Make sure the Wi-Fi network does not have client/AP isolation enabled.
- In the Expo terminal, press `?` to view available commands.

You can verify that Metro is responding from the iPhone by opening:

```text
http://YOUR_COMPUTER_IPV4_ADDRESS:8081/status
```

A working Metro server responds with:

```text
packager-status:running
```

To find the computer's IPv4 address on Windows, run `ipconfig` and check the Wi-Fi adapter.

## Other start commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start Expo Go using the local network |
| `npm run start:lan` | Explicit LAN start |
| `npm run start:clear` | LAN start with Metro cache cleared |
| `npm run start:tunnel` | Start using Expo's tunnel service |
| `npm run android` | Start for Android |
| `npm run ios` | Start for iOS simulator |
| `npm run web` | Start the web version |

The tunnel command requires working DNS and outbound connectivity to Expo's tunnel infrastructure. If the tunnel service cannot be reached, use the LAN command when both devices share a network.

## Project structure

```text
src/
├── types/
├── context/
├── navigation/
├── screens/
└── utils/
```

## Tech stack

- Expo SDK 51
- React Native 0.74
- TypeScript
- React Navigation
- Context API
- AsyncStorage
