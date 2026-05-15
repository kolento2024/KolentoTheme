'use strict';

/** 与 package.json contributes.themes[].id 一致，用于 workbench.colorTheme 与 [id] 作用域 */
const THEME_ID = 'kolento-dark';

/** workbench.colorCustomizations 中按主题作用域写入 */
const THEME_SCOPE = `[${THEME_ID}]`;

/** 与 themes/kolento-dark.json 中 name 一致（展示用） */
const THEME_LABEL = 'Kolento Dark';

/**
 * Webview 里用的短 id → VS Code workbench.colorCustomizations 键
 * @type {Record<string, string>}
 */
const UI_TO_VSCODE = {
	titleBarBg: 'titleBar.activeBackground',
	titleBarFg: 'titleBar.activeForeground',
	menuBarBg: 'menu.background',
	menuBarFg: 'menu.foreground',
	activityBarBg: 'activityBar.background',
	activityBarFg: 'activityBar.foreground',
	activityBarInactiveFg: 'activityBar.inactiveForeground',
	sideBarBg: 'sideBar.background',
	sideBarFg: 'sideBar.foreground',
	tabBarBg: 'editorGroupHeader.tabsBackground',
	tabActiveBg: 'tab.activeBackground',
	tabInactiveBg: 'tab.inactiveBackground',
	tabActiveFg: 'tab.activeForeground',
	tabInactiveFg: 'tab.inactiveForeground',
	toolbarBg: 'breadcrumb.background',
	editorFg: 'editor.foreground',
	editorBg: 'editor.background'
};

/** 设置面板中的展示顺序、标签与说明（Webview 每行下方展示） */
const FIELDS = [
	{
		id: 'titleBarBg',
		label: '顶部标题栏背景',
		comment: '窗口最顶端整条：项目名、窗口按钮所在区域的背景（对应 titleBar.activeBackground）。'
	},
	{
		id: 'titleBarFg',
		label: '顶部标题栏文字',
		comment: '标题栏上的标题、菜单文字等前景色（对应 titleBar.activeForeground）。'
	},
	{
		id: 'menuBarBg',
		label: '下拉菜单背景',
		comment: '从菜单栏点开后弹出菜单（文件、编辑等）的面板背景（对应 menu.background）。'
	},
	{
		id: 'menuBarFg',
		label: '下拉菜单文字',
		comment: '上述弹出菜单里的文字与图标颜色（对应 menu.foreground）。'
	},
	{
		id: 'activityBarBg',
		label: '左侧活动栏背景',
		comment: '最左侧竖条：资源管理器、搜索、Git 等图标背后的背景（对应 activityBar.background）。'
	},
	{
		id: 'activityBarFg',
		label: '左侧活动栏选中图标',
		comment: '当前选中的视图（如资源管理器）对应图标的高亮色（对应 activityBar.foreground）。'
	},
	{
		id: 'activityBarInactiveFg',
		label: '左侧活动栏未选中图标',
		comment: '未选中视图时，其余图标的颜色（对应 activityBar.inactiveForeground）。'
	},
	{
		id: 'sideBarBg',
		label: '侧栏（资源管理器等）背景',
		comment: '资源管理器、大纲等侧边视图所在面板的背景（对应 sideBar.background）。'
	},
	{
		id: 'sideBarFg',
		label: '侧栏文字',
		comment: '侧栏里文件名、树节点等文字颜色（对应 sideBar.foreground）。'
	},
	{
		id: 'tabBarBg',
		label: '标签栏 / 编辑器组顶条背景',
		comment: '编辑器上方放「多个文件标签」的那一条区域底色（对应 editorGroupHeader.tabsBackground）。'
	},
	{
		id: 'tabActiveBg',
		label: '当前标签背景',
		comment: '当前正在编辑文件对应标签的底色（对应 tab.activeBackground）。'
	},
	{
		id: 'tabInactiveBg',
		label: '非当前标签背景',
		comment: '未选中文件标签的底色（对应 tab.inactiveBackground）。'
	},
	{
		id: 'tabActiveFg',
		label: '当前标签文字',
		comment: '当前标签上的文件名等文字颜色（对应 tab.activeForeground）。'
	},
	{
		id: 'tabInactiveFg',
		label: '非当前标签文字',
		comment: '未选中标签上的文字颜色（对应 tab.inactiveForeground）。'
	},
	{
		id: 'toolbarBg',
		label: '面包屑 / 工具条区域背景',
		comment: '编辑器顶部面包屑路径条等区域的背景（对应 breadcrumb.background）。'
	},
	{
		id: 'editorFg',
		label: '编辑器主文字（代码默认前景）',
		comment: '代码编辑区默认文字颜色，影响未单独高亮的普通内容（对应 editor.foreground）。'
	},
	{
		id: 'editorBg',
		label: '编辑器背景',
		comment: '代码编辑区主画布背景色（对应 editor.background）。'
	}
];

module.exports = {
	THEME_ID,
	THEME_SCOPE,
	THEME_LABEL,
	UI_TO_VSCODE,
	FIELDS
};
