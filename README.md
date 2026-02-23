1024 游戏

运行：在浏览器中打开 `index.html`（双击或使用 `open` 命令）。

操作：使用方向键或在触摸屏上滑动来移动方块，合并相同数字，目标得到 1024。

本地服务器：项目包含一个无依赖的 Node 静态服务器脚本 `server.js`，可用于在本地托管文件以便测试移动端或调试场景。

运行（需要已安装 Node.js）：

```bash
# 在项目根目录运行
node server.js

# 或自定义端口
PORT=8080 node server.js
```

替代快速运行（无需额外文件，使用 Python）：

```bash
# Python 3
python3 -m http.server 8000
```

打开浏览器访问：http://localhost:8000