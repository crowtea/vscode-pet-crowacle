// Import the Visual Studio Code Extension API.
import * as vscode from 'vscode';

/**
 * Provides the content displayed inside Crowacle's sidebar view.
 */
class CrowacleViewProvider implements vscode.WebviewViewProvider {
	// Must match the view ID declared in package.json.
	public static readonly viewType = 'crowacle.companion';

	public constructor(
		private readonly extensionUri: vscode.Uri
	) {}

	/**
	 * VS Code calls this method when the Crow Zero view is opened.
	 */
	public resolveWebviewView(
		webviewView: vscode.WebviewView
	): void {
		const webview = webviewView.webview;

		// Permit the webview to load files only from our media folder.
		webview.options = {
			enableScripts: false,
			localResourceRoots: [
				vscode.Uri.joinPath(this.extensionUri, 'media')
			]
		};

		// Convert the local PNG path into a URI the webview may use.
		const crowImageUri = webview.asWebviewUri(
			vscode.Uri.joinPath(
				this.extensionUri,
				'media',
				'crow-zero.png'
			)
		);

		webview.html = this.getHtml(webview, crowImageUri);
	}

	/**
	 * Builds the HTML displayed inside the sidebar.
	 */
	private getHtml(
		webview: vscode.Webview,
		crowImageUri: vscode.Uri
	): string {
		return /* html */ `
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">

				<meta
					http-equiv="Content-Security-Policy"
					content="
						default-src 'none';
						img-src ${webview.cspSource};
						style-src 'unsafe-inline';
					"
				>

				<meta
					name="viewport"
					content="width=device-width, initial-scale=1.0"
				>

				<title>Crow Zero</title>

				<style>
					body {
						box-sizing: border-box;
						display: flex;
						flex-direction: column;
						align-items: center;
						margin: 0;
						padding: 18px;
						color: var(--vscode-foreground);
						background: var(--vscode-sideBar-background);
						font-family: var(--vscode-font-family);
						text-align: center;
					}

					.crow {
						display: block;
						width: min(100%, 320px);
						height: auto;
						margin-top: 12px;
					}

					.dialogue {
						margin-top: 18px;
						padding: 10px 14px;
						border: 1px solid var(--vscode-widget-border);
						border-radius: 12px;
						background: var(--vscode-editor-background);
						line-height: 1.4;
					}
				</style>
			</head>

			<body>
				<img
					class="crow"
					src="${crowImageUri}"
					alt="Crow Zero, the Crowacle coding companion"
				>

				<p class="dialogue">
					What are we building?
				</p>
			</body>
			</html>
		`;
	}
}

/**
 * Called by VS Code when the extension is activated.
 */
export function activate(context: vscode.ExtensionContext): void {
	console.log('Crowacle is now active.');

	const crowacleProvider = new CrowacleViewProvider(
		context.extensionUri
	);

	const helloWorldCommand = vscode.commands.registerCommand(
		'vscode-crowacle.helloWorld',
		() => {
			vscode.window.showInformationMessage(
				'Hello World from Crowacle!'
			);
		}
	);

	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(
			CrowacleViewProvider.viewType,
			crowacleProvider
		),
		helloWorldCommand
	);
}

/**
 * Called when the extension is deactivated.
 */
export function deactivate(): void {}
