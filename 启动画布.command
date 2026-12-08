#!/bin/bash
# 小云雀画布 · Electron 桌面应用启动器
# 保留终端窗口用于查看启动错误；关闭应用即可结束主进程。
cd "$(dirname "$0")"

if [ -s "$HOME/.nvm/nvm.sh" ]; then
  . "$HOME/.nvm/nvm.sh"
fi
export PATH="$HOME/.local/bin:$HOME/.npm-global/bin:$HOME/.volta/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:$PATH"

if ! command -v node >/dev/null 2>&1; then
  echo "未找到 Node.js。请安装 Node.js 20 或更新版本后重试。"
  read -r -p "按回车关闭"
  exit 1
fi
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "当前 Node.js 版本低于 20，请升级后重试。"
  read -r -p "按回车关闭"
  exit 1
fi
if [ ! -x "./node_modules/.bin/electron" ]; then
  echo "Electron 依赖未安装。请先在此文件夹中运行 npm install。"
  read -r -p "按回车关闭"
  exit 1
fi

npm start
if [ "$?" -ne 0 ]; then
  read -r -p "启动失败，按回车关闭"
fi
