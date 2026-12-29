import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Crowacle Extension Test Suite', () => {

	// Locate Crowacle using its internal extension name.
	function getCrowacleExtension(): vscode.Extension<unknown> {
		const extension = vscode.extensions.all.find(
			extension =>
				extension.packageJSON.name === 'vscode-crowacle'
		);

		assert.ok(extension, 'Crowacle extension was not found.');

		return extension;
	}

	// Verify that VS Code recognises the extension.
	test('Crowacle is available', () => {
		const extension = getCrowacleExtension();

		assert.ok(extension);
	});

	// Verify that the extension activates successfully.
	test('Crowacle activates successfully', async () => {
		const extension = getCrowacleExtension();

		await extension.activate();

		assert.strictEqual(extension.isActive, true);
	});

	// Verify that the Crow Zero Webview is declared correctly.
	test('Crow Zero view is configured correctly', () => {
		const extension = getCrowacleExtension();

		const views = extension.packageJSON.contributes.views.crowacle;

		assert.ok(Array.isArray(views));

		assert.ok(
			views.some(
				(view: { id: string; type: string }) =>
					view.id === 'crowacle.companion' &&
					view.type === 'webview'
			),
			'Crow Zero Webview declaration was not found.'
		);
	});
});