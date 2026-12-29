# Crowacle

A virtual crow companion that lives inside Visual Studio Code.

Crowacle is a lightweight VS Code extension built with TypeScript, bringing a small feathered companion into your workspace.

## Preview

![Crowacle running inside Visual Studio Code](docs/images/crowacle-preview.png)

*Meet Crow Zero, your feathered coding companion.*

## Project Status

**Early development — v0.0.1**

Crowacle is currently under active development and has not yet been published to the Visual Studio Marketplace.

## Features

- Dedicated Activity Bar icon
- Integrated sidebar companion
- Custom Webview interface
- Illustrated crow companion — Crow Zero
- Dialogue bubble
- Cross-platform development support for Windows and macOS

## Technology Stack

| Technology            | Purpose                 |
| --------------------- | ----------------------- |
| TypeScript            | Extension development   |
| Node.js               | Development environment |
| VS Code Extension API | Editor integration      |
| HTML and CSS          | Webview interface       |
| npm                   | Dependency management   |
| ESLint                | Static code analysis    |
| Mocha                 | Automated testing       |
| Git                   | Version control         |

## Development Setup

### Prerequisites

- Visual Studio Code 1.136.0 or later
- Node.js 24 LTS
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/crowtea/vscode-pet-crowacle.git
cd vscode-pet-crowacle
```

Install project dependencies:

```bash
npm ci
```

Compile the extension:

```bash
npm run compile
```

Open the project in Visual Studio Code:

```bash
code .
```

Press `F5` to launch the Extension Development Host and select the Crowacle icon in the Activity Bar.

## Development Commands

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm ci`          | Install dependencies from the lockfile  |
| `npm run compile` | Compile TypeScript                      |
| `npm run watch`   | Recompile automatically on file changes |
| `npm run lint`    | Perform static code analysis            |
| `npm test`        | Execute automated tests                 |
| `npm audit`       | Audit project dependencies              |

## Project Structure

```text
vscode-pet-crowacle/
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   ├── settings.json
│   └── tasks.json
├── docs/
│   └── images/
│       └── crowacle-preview.png
├── media/
│   ├── crow-zero.png
│   └── crowacle-icon.svg
├── src/
│   ├── test/
│   │   └── extension.test.ts
│   └── extension.ts
├── .gitignore
├── .vscode-test.mjs
├── .vscodeignore
├── CHANGELOG.md
├── eslint.config.mjs
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

## Platform Compatibility

The development toolchain has been validated on the following platforms:

| Platform   | Architecture |
| ---------- | ------------ |
| Windows 11 | x64          |
| macOS      | ARM64        |

## Known Limitations

- Limited automated test coverage.
- Outstanding security advisories affecting transitive development dependencies.
- Not yet available through the Visual Studio Marketplace.

## Artwork

The Crow Zero illustration and Crowacle icon were generated
using OpenAI's ChatGPT for this project.

## License

Crowacle is licensed under the GNU General Public License
v3.0 only (GPL-3.0-only).

You are free to use, study, modify and redistribute the
software under the terms of this license. Distributed
modified versions must remain licensed under GPL-3.0.

See the [LICENSE](LICENSE) file for the full license text.

## Author

Developed by Nina Köntges ([crowtea](https://github.com/crowtea)).

