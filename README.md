# Kolento Theme

暗色主题 **Kolento Dark**，并可在图形界面中为标题栏、侧栏、标签栏、编辑区等选择颜色，
保存到用户设置中的 `workbench.colorCustomizations`（仅作用于主题 `kolento-dark`）。

## 使用

1. 在 **颜色主题** 中选择 **Kolento Dark**。
2. 按 `Ctrl+Shift+P`（macOS：`Cmd+Shift+P`）打开命令面板，运行 **「Kolento Theme: 打开色调自定义」**。
3. 用颜色选择器或十六进制输入调色，点击 **保存到设置**。
4. **恢复主题默认** 会清除对该主题的自定义覆盖，恢复 `themes/kolento-dark.json` 中的默认色值。

## 自定义配置图示

![色调自定义界面](https://raw.githubusercontent.com/kolento2024/KolentoTheme/master/media/example.jpg)

## 发布与本地打包

在项目根目录执行：

```bash
npx @vscode/vsce package
```

生成 `.vsix` 后，可在 Visual Studio Marketplace 上传，或在 VS Code 中选择 **从 VSIX 安装**。

## 要求

- VS Code `^1.85.0` 或兼容的 Cursor / VS Code 变体。

## 许可证

见仓库内许可证文件（若未添加，发布前请自行补充 `LICENSE`）。
