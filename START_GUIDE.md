# Idea Refinery 启动指南

## 问题排查

如果遇到 `localhost 拒绝连接` 的问题，请按照以下步骤操作：

## 方法一：使用命令行启动（推荐）

### 1. 打开 PowerShell 或 命令提示符

在项目目录 `E:\PycharmProject\003 LLM\Idea Refinery\idea-refinery` 中：

```powershell
cd "E:\PycharmProject\003 LLM\Idea Refinery\idea-refinery"
```

### 2. 确认依赖已安装

```powershell
npm install
```

### 3. 启动开发服务器

```powershell
npm run dev
```

### 4. 等待启动完成

你应该会看到类似这样的输出：

```
▲ Next.js 16.1.0
- Local:        http://localhost:3000
- Environments: .env.local

✓ Starting...
✓ Ready in 2.5s
```

### 5. 访问应用

在浏览器中打开：http://localhost:3000

---

## 方法二：使用批处理文件启动

### 1. 双击运行

找到项目目录中的 `start-dev.bat` 文件，双击运行。

### 2. 查看输出

窗口会显示启动过程，等待看到 "Ready" 消息。

### 3. 访问应用

在浏览器中打开：http://localhost:3000

---

## 常见问题排查

### 问题1：端口被占用

**错误信息**：`Port 3000 is already in use`

**解决方法**：

1. 查找占用端口的进程：
```powershell
netstat -ano | findstr :3000
```

2. 结束该进程（记下PID）：
```powershell
taskkill /PID <进程ID> /F
```

3. 或者使用其他端口：
```powershell
npm run dev -- -p 3001
```
然后访问 http://localhost:3001

### 问题2：依赖安装失败

**解决方法**：

1. 删除 node_modules 和 package-lock.json：
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
```

2. 重新安装：
```powershell
npm install
```

### 问题3：缓存问题

**解决方法**：

1. 清除 Next.js 缓存：
```powershell
Remove-Item -Recurse -Force .next
```

2. 重新启动：
```powershell
npm run dev
```

### 问题4：TypeScript 错误

**解决方法**：

1. 检查 TypeScript 编译：
```powershell
npx tsc --noEmit
```

2. 如果有错误，修复后重新启动。

### 问题5：Node.js 版本问题

**要求**：Node.js 18.17 或更高版本

**检查版本**：
```powershell
node -v
```

如果版本过低，请从 https://nodejs.org/ 下载最新的 LTS 版本。

---

## 手动启动步骤（详细版）

### 步骤 1：打开终端

- Windows: 按 `Win + R`，输入 `cmd` 或 `powershell`
- 或：在项目文件夹中右键，选择"在终端中打开"

### 步骤 2：导航到项目目录

```powershell
cd "E:\PycharmProject\003 LLM\Idea Refinery\idea-refinery"
```

### 步骤 3：验证环境

```powershell
# 检查 Node.js 版本
node -v

# 检查 npm 版本
npm -v

# 检查项目文件
dir
```

应该看到 `package.json`、`app`、`components` 等文件和文件夹。

### 步骤 4：安装依赖（如果是首次运行）

```powershell
npm install
```

等待安装完成（可能需要几分钟）。

### 步骤 5：启动开发服务器

```powershell
npm run dev
```

### 步骤 6：等待编译

你会看到类似这样的输出：

```
  ▲ Next.js 16.1.0 (Turbopack)
  - Local:        http://localhost:3000

  ✓ Starting...
  ○ Compiling / ...
  ✓ Compiled / in 2.1s
```

### 步骤 7：打开浏览器

在浏览器地址栏输入：
```
http://localhost:3000
```

或者点击终端中显示的链接。

---

## 验证启动成功

### 成功标志

1. **终端输出**：
   - ✓ Ready in X.Xs
   - Local: http://localhost:3000

2. **浏览器**：
   - 页面加载成功
   - 看到 "Idea Refinery" 标题
   - 左侧有5个步骤导航

3. **端口检查**：
```powershell
netstat -ano | findstr :3000
```
应该看到 LISTENING 状态。

### 失败标志

1. **终端**：
   - 显示红色错误信息
   - 进程自动退出

2. **浏览器**：
   - "无法访问此页面"
   - "连接被拒绝"
   - 404 错误

---

## 调试模式启动

如果常规启动失败，尝试使用调试模式：

```powershell
# 方式1：显示详细日志
npm run dev -- --debug

# 方式2：使用 Turbopack（更快）
npm run dev -- --turbo

# 方式3：指定端口
npm run dev -- -p 3001
```

---

## 获取帮助

如果以上所有方法都失败，请提供以下信息：

1. **Node.js 版本**：
```powershell
node -v
```

2. **npm 版本**：
```powershell
npm -v
```

3. **完整错误信息**：
   - 复制终端中的所有红色错误文本
   - 截图浏览器错误页面

4. **项目状态**：
```powershell
# 检查 package.json
Get-Content package.json

# 检查是否有 node_modules
Test-Path node_modules

# 检查是否有 .next
Test-Path .next
```

---

## 快速命令参考

```powershell
# 进入项目目录
cd "E:\PycharmProject\003 LLM\Idea Refinery\idea-refinery"

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行生产服务器
npm start

# 清除缓存
Remove-Item -Recurse -Force .next

# 重新安装依赖
Remove-Item -Recurse -Force node_modules
npm install
```

---

## 成功启动后的使用

1. **开始使用**：
   - 在"第一步：JTBD框架"中输入你的想法
   - 按照步骤依次完成

2. **保存进度**：
   - 所有数据自动保存到浏览器
   - 可以随时关闭和重新打开

3. **导出文档**：
   - 完成所有步骤后
   - 点击左下角"导出文档"按钮

4. **停止服务器**：
   - 在终端按 `Ctrl + C`
   - 确认停止：输入 `Y` 并回车

---

祝使用愉快！🚀

