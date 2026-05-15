'use strict';

const fs = require('fs');
const path = require('path');
const vscode = require('vscode');
const { THEME_ID, THEME_SCOPE, THEME_LABEL, UI_TO_VSCODE, FIELDS } = require('./themeColorKeys.js');
const { buildCustomizerHtml } = require('./themeCustomizerWebview.js');

function getNonce() {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	let t = '';
	for (let i = 0; i < 32; i++) {
		t += chars.charAt(Math.floor(Math.random() * chars.length));
	}
	return t;
}

/**
 * @param {string} s
 * @returns {string}
 */
function normalizeHex(s) {
	let x = String(s).trim();
	if (!x.startsWith('#')) {
		x = `#${x}`;
	}
	if (/^#[0-9A-Fa-f]{3}$/.test(x)) {
		const r = x[1];
		const g = x[2];
		const b = x[3];
		x = `#${r}${r}${g}${g}${b}${b}`;
	}
	if (!/^#[0-9A-Fa-f]{6}$/.test(x)) {
		return '#888888';
	}
	return x.toLowerCase();
}

/**
 * @param {string} extensionPath
 * @returns {Record<string, string>}
 */
function loadThemeBaseColors(extensionPath) {
	const p = path.join(extensionPath, 'themes', 'kolento-dark.json');
	const raw = fs.readFileSync(p, 'utf8');
	const json = JSON.parse(raw);
	return json.colors && typeof json.colors === 'object' ? json.colors : {};
}

/**
 * @param {string} extensionPath
 * @returns {Record<string, string>}
 */
function getInitialUiColors(extensionPath) {
	const base = loadThemeBaseColors(extensionPath);
	const cfg = vscode.workspace.getConfiguration();
	const all = cfg.get('workbench.colorCustomizations');
	const scoped =
		all && typeof all === 'object' && all[THEME_SCOPE] && typeof all[THEME_SCOPE] === 'object'
			? /** @type {Record<string, string>} */ (all[THEME_SCOPE])
			: {};
	const out = {};
	for (const { id } of FIELDS) {
		const vk = UI_TO_VSCODE[id];
		const raw = scoped[vk] ?? base[vk];
		out[id] = normalizeHex(typeof raw === 'string' ? raw : '#888888');
	}
	return out;
}

/**
 * @param {Record<string, string>} ui
 * @returns {Record<string, string>}
 */
function uiToWorkbenchOverrides(ui) {
	const o = {};
	for (const [id, hex] of Object.entries(ui)) {
		const k = UI_TO_VSCODE[id];
		if (k) {
			o[k] = normalizeHex(hex);
		}
	}
	return o;
}

/**
 * @param {vscode.ExtensionContext} context
 * @param {Record<string, string>} ui
 */
async function applyUiColors(context, ui) {
	const cfg = vscode.workspace.getConfiguration();
	const all = cfg.get('workbench.colorCustomizations');
	const merged = all && typeof all === 'object' ? { ...all } : {};
	const prev = merged[THEME_SCOPE] && typeof merged[THEME_SCOPE] === 'object' ? merged[THEME_SCOPE] : {};
	merged[THEME_SCOPE] = { ...prev, ...uiToWorkbenchOverrides(ui) };
	await cfg.update('workbench.colorCustomizations', merged, vscode.ConfigurationTarget.Global);
}

async function resetScopedColors() {
	const cfg = vscode.workspace.getConfiguration();
	const all = cfg.get('workbench.colorCustomizations');
	if (!all || typeof all !== 'object') {
		return;
	}
	const merged = { ...all };
	delete merged[THEME_SCOPE];
	await cfg.update(
		'workbench.colorCustomizations',
		Object.keys(merged).length ? merged : {},
		vscode.ConfigurationTarget.Global
	);
}

/**
 * @param {vscode.ExtensionContext} context
 */
function openCustomizer(context) {
	const panel = vscode.window.createWebviewPanel(
		'kolentoThemeCustomizer',
		'Kolento Theme 色调',
		vscode.ViewColumn.One,
		{ enableScripts: true, retainContextWhenHidden: true }
	);
	panel.iconPath = vscode.Uri.joinPath(context.extensionUri, 'media', 'icon.jpg');
	const nonce = getNonce();
	const initial = getInitialUiColors(context.extensionPath);
	panel.webview.html = buildCustomizerHtml(panel.webview.cspSource, nonce, initial);

	panel.webview.onDidReceiveMessage(
		async (msg) => {
			if (msg?.type === 'save' && msg.colors && typeof msg.colors === 'object') {
				try {
					await applyUiColors(context, msg.colors);
					panel.webview.postMessage({
						type: 'init',
						colors: getInitialUiColors(context.extensionPath),
						message: '已写入用户设置（workbench.colorCustomizations）。'
					});
				} catch (e) {
					const m = e instanceof Error ? e.message : String(e);
					panel.webview.postMessage({ type: 'init', colors: getInitialUiColors(context.extensionPath), message: `保存失败：${m}` });
				}
				return;
			}
			if (msg?.type === 'reset') {
				try {
					await resetScopedColors();
					panel.webview.postMessage({
						type: 'init',
						colors: getInitialUiColors(context.extensionPath),
						message: '已清除本主题的自定义覆盖，恢复为 kolento-dark.json 默认。'
					});
				} catch (e) {
					const m = e instanceof Error ? e.message : String(e);
					panel.webview.postMessage({ type: 'init', colors: getInitialUiColors(context.extensionPath), message: `重置失败：${m}` });
				}
			}
		},
		undefined,
		context.subscriptions
	);

	const current = vscode.workspace.getConfiguration().get('workbench.colorTheme');
	if (current !== THEME_ID) {
		void vscode.window
			.showInformationMessage(
				`当前未使用「${THEME_LABEL}」配色主题（主题 id：${THEME_ID}），自定义颜色仅在切换到该主题后可见。`,
				'选择颜色主题'
			)
			.then((sel) => {
				if (sel === '选择颜色主题') {
					void vscode.commands.executeCommand('workbench.action.selectTheme');
				}
			});
	}
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	context.subscriptions.push(
		vscode.commands.registerCommand('kolentoTheme.openCustomizer', () => {
			openCustomizer(context);
		})
	);
}

function deactivate() {}

module.exports = {
	activate,
	deactivate
};
