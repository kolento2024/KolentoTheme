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
	activityBarActiveItemBg: 'activityBar.activeBackground',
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

/**
 * Webview 短 id → VS Code editor.tokenColorCustomizations 简写键（仅作用于当前配色主题作用域）
 * @type {Record<string, string>}
 */
const TOKEN_TO_VSCODE = {
	tokenComments: 'comments',
	tokenStrings: 'strings',
	tokenKeywords: 'keywords',
	tokenFunctions: 'functions',
	tokenTypes: 'types',
	tokenVariables: 'variables',
	tokenNumbers: 'numbers'
};

/** 设置面板中的展示顺序、标签与说明（Webview 每行下方展示）；domain 为 workbench 或 token */
const FIELDS = [
	{
		id: 'titleBarBg',
		domain: 'workbench',
		label: '顶部标题栏背景',
		comment: '窗口最顶端整条：项目名、窗口按钮所在区域的背景（对应 titleBar.activeBackground）。'
	},
	{
		id: 'titleBarFg',
		domain: 'workbench',
		label: '顶部标题栏文字',
		comment: '标题栏上的标题、菜单文字等前景色（对应 titleBar.activeForeground）。'
	},
	{
		id: 'menuBarBg',
		domain: 'workbench',
		label: '下拉菜单背景',
		comment: '从菜单栏点开后弹出菜单（文件、编辑等）的面板背景（对应 menu.background）。'
	},
	{
		id: 'menuBarFg',
		domain: 'workbench',
		label: '下拉菜单文字',
		comment: '上述弹出菜单里的文字与图标颜色（对应 menu.foreground）。'
	},
	{
		id: 'activityBarBg',
		domain: 'workbench',
		label: '左侧活动栏背景',
		comment: '最左侧竖条：资源管理器、搜索、Git 等图标背后的背景（对应 activityBar.background）。'
	},
	{
		id: 'activityBarActiveItemBg',
		domain: 'workbench',
		label: '左侧活动栏：当前视图图标背后高亮',
		comment: '当前选中的活动栏项（如资源管理器）背后圆角/块面高亮底色（对应 activityBar.activeBackground）。'
	},
	{
		id: 'activityBarFg',
		domain: 'workbench',
		label: '左侧活动栏选中图标',
		comment: '当前选中的视图（如资源管理器）对应图标的高亮色（对应 activityBar.foreground）。'
	},
	{
		id: 'activityBarInactiveFg',
		domain: 'workbench',
		label: '左侧活动栏未选中图标',
		comment: '未选中视图时，其余图标的颜色（对应 activityBar.inactiveForeground）。'
	},
	{
		id: 'sideBarBg',
		domain: 'workbench',
		label: '侧栏（资源管理器等）背景',
		comment: '资源管理器、大纲等侧边视图所在面板的背景（对应 sideBar.background）。'
	},
	{
		id: 'sideBarFg',
		domain: 'workbench',
		label: '侧栏文字',
		comment: '侧栏里文件名、树节点等文字颜色（对应 sideBar.foreground）。'
	},
	{
		id: 'tabBarBg',
		domain: 'workbench',
		label: '标签栏 / 编辑器组顶条背景',
		comment: '编辑器上方放「多个文件标签」的那一条区域底色（对应 editorGroupHeader.tabsBackground）。'
	},
	{
		id: 'tabActiveBg',
		domain: 'workbench',
		label: '当前标签背景',
		comment: '当前正在编辑文件对应标签的底色（对应 tab.activeBackground）。'
	},
	{
		id: 'tabInactiveBg',
		domain: 'workbench',
		label: '非当前标签背景',
		comment: '未选中文件标签的底色（对应 tab.inactiveBackground）。'
	},
	{
		id: 'tabActiveFg',
		domain: 'workbench',
		label: '当前标签文字',
		comment: '当前标签上的文件名等文字颜色（对应 tab.activeForeground）。'
	},
	{
		id: 'tabInactiveFg',
		domain: 'workbench',
		label: '非当前标签文字',
		comment: '未选中标签上的文字颜色（对应 tab.inactiveForeground）。'
	},
	{
		id: 'toolbarBg',
		domain: 'workbench',
		label: '面包屑 / 工具条区域背景',
		comment: '编辑器顶部面包屑路径条等区域的背景（对应 breadcrumb.background）。'
	},
	{
		id: 'editorFg',
		domain: 'workbench',
		label: '编辑器主文字（代码默认前景）',
		comment: '代码编辑区默认文字颜色，影响未单独高亮的普通内容（对应 editor.foreground）。'
	},
	{
		id: 'editorBg',
		domain: 'workbench',
		label: '编辑器背景',
		comment: '代码编辑区主画布背景色（对应 editor.background）。'
	},
	{
		id: 'tokenComments',
		domain: 'token',
		label: '代码：注释',
		comment: '注释语法高亮色（写入 editor.tokenColorCustomizations 的 comments）。'
	},
	{
		id: 'tokenStrings',
		domain: 'token',
		label: '代码：字符串',
		comment: '字符串字面量颜色（strings）。'
	},
	{
		id: 'tokenKeywords',
		domain: 'token',
		label: '代码：关键字 / 存储类',
		comment: 'if、class、const 等关键字与 storage 高亮（keywords）。'
	},
	{
		id: 'tokenFunctions',
		domain: 'token',
		label: '代码：函数名',
		comment: '函数定义与调用名等高亮（functions）。'
	},
	{
		id: 'tokenTypes',
		domain: 'token',
		label: '代码：类型 / 类名',
		comment: '类型与类名等高亮（types）。'
	},
	{
		id: 'tokenVariables',
		domain: 'token',
		label: '代码：变量',
		comment: '变量标识符颜色（variables）。'
	},
	{
		id: 'tokenNumbers',
		domain: 'token',
		label: '代码：数字 / 语言常量',
		comment: '数值与 true、false、null 等（numbers）。'
	}
];

module.exports = {
	THEME_ID,
	THEME_SCOPE,
	THEME_LABEL,
	UI_TO_VSCODE,
	TOKEN_TO_VSCODE,
	FIELDS
};
