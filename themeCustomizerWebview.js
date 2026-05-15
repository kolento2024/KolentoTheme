'use strict';

const { FIELDS } = require('./themeColorKeys.js');

/**
 * @param {string} cspSource
 * @param {string} nonce
 * @param {Record<string, string>} initialColors id -> #hex
 */
function buildCustomizerHtml(cspSource, nonce, initialColors) {
	const fieldsJson = JSON.stringify(FIELDS).replace(/</g, '\\u003c');
	const initialJson = JSON.stringify(initialColors).replace(/</g, '\\u003c');

	return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
<style>
  :root { color-scheme: dark; }
  body {
    font-family: var(--vscode-font-family), system-ui, sans-serif;
    font-size: 13px;
    color: var(--vscode-foreground);
    background: var(--vscode-editor-background);
    margin: 0;
    padding: 12px 14px 18px;
    line-height: 1.45;
  }
  h1 { font-size: 15px; font-weight: 600; margin: 0 0 4px; }
  p.hint { opacity: 0.75; margin: 0 0 14px; font-size: 12px; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 8px 6px; text-align: left; vertical-align: middle; border-bottom: 1px solid var(--vscode-widget-border, #333); }
  th { font-weight: 600; font-size: 12px; opacity: 0.9; }
  td.label { width: 42%; }
  .row-title { font-weight: 500; }
  .row-hint { margin-top: 4px; font-size: 11px; line-height: 1.35; opacity: 0.72; font-weight: 400; }
  td input[type="color"] { width: 44px; height: 28px; padding: 0; border: none; background: transparent; cursor: pointer; }
  td input.hex { width: 100%; max-width: 120px; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--vscode-input-border); background: var(--vscode-input-background); color: var(--vscode-input-foreground); font-family: ui-monospace, monospace; font-size: 12px; }
  .actions { margin-top: 16px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
  button {
    padding: 7px 14px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-size: 13px;
    background: var(--vscode-button-background);
    color: var(--vscode-button-foreground);
  }
  button.secondary { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
  #status { font-size: 12px; opacity: 0.85; min-height: 1.2em; }
</style>
</head>
<body>
  <h1>Kolento Theme 色调</h1>
  <p class="hint">仅作用于配色主题「Kolento Dark」。界面色写入 workbench.colorCustomizations；代码语法色（注释、字符串等）写入 editor.tokenColorCustomizations，均带 [kolento-dark] 作用域。命令面板 →「Kolento Theme: 打开色调自定义」可再次打开。下表每行下方为该项说明。</p>
  <table><thead><tr><th>区域</th><th>色块</th><th>十六进制</th></tr></thead><tbody id="rows"></tbody></table>
  <div class="actions">
    <button type="button" id="save">保存到设置</button>
    <button type="button" class="secondary" id="reset">恢复主题默认</button>
    <span id="status"></span>
  </div>
  <script nonce="${nonce}">
(function () {
  const vscode = acquireVsCodeApi();
  const FIELDS = ${fieldsJson};
  const initial = ${initialJson};
  const rows = document.getElementById('rows');
  const status = document.getElementById('status');

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function rowHtml(f) {
    const v = initial[f.id] || '#888888';
    var hint = '';
    if (f.comment) {
      hint = '<div class="row-hint">' + escHtml(f.comment) + '</div>';
    }
    return '<tr data-id="' + f.id + '">' +
      '<td class="label"><div class="row-title">' + escHtml(f.label) + '</div>' + hint + '</td>' +
      '<td><input type="color" class="picker" data-id="' + f.id + '" value="' + v + '"></td>' +
      '<td><input type="text" class="hex" data-id="' + f.id + '" value="' + v + '" spellcheck="false"></td></tr>';
  }
  rows.innerHTML = FIELDS.map(rowHtml).join('');

  function bind(id, picker, hex) {
    picker.addEventListener('input', function () {
      hex.value = picker.value.toUpperCase();
    });
    hex.addEventListener('input', function () {
      var x = hex.value.trim();
      if (!x.startsWith('#')) x = '#' + x;
      if (/^#[0-9A-Fa-f]{6}$/i.test(x)) { picker.value = x.toUpperCase(); }
    });
    hex.addEventListener('change', function () {
      var x = hex.value.trim();
      if (!x.startsWith('#')) x = '#' + x;
      if (/^#[0-9A-Fa-f]{6}$/i.test(x)) { picker.value = x.toUpperCase(); }
    });
  }
  rows.querySelectorAll('tr').forEach(function (tr) {
    var id = tr.getAttribute('data-id');
    bind(id, tr.querySelector('.picker'), tr.querySelector('.hex'));
  });

  function collect() {
    var out = {};
    rows.querySelectorAll('tr').forEach(function (tr) {
      var id = tr.getAttribute('data-id');
      var h = tr.querySelector('.hex').value.trim();
      if (!h.startsWith('#')) h = '#' + h;
      out[id] = h;
    });
    return out;
  }

  document.getElementById('save').addEventListener('click', function () {
    status.textContent = '';
    vscode.postMessage({ type: 'save', colors: collect() });
  });
  document.getElementById('reset').addEventListener('click', function () {
    status.textContent = '';
    vscode.postMessage({ type: 'reset' });
  });

  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || d.type !== 'init' || !d.colors) return;
    Object.keys(d.colors).forEach(function (id) {
      var tr = rows.querySelector('tr[data-id="' + id + '"]');
      if (!tr) return;
      var c = d.colors[id];
      tr.querySelector('.picker').value = c;
      tr.querySelector('.hex').value = String(c).toUpperCase();
    });
    if (d.message) status.textContent = d.message;
  });
})();
  </script>
</body>
</html>`;
}

module.exports = { buildCustomizerHtml };
