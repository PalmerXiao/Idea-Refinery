@echo off
echo ========================================
echo Idea Refinery - 修复并启动
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] 结束占用端口的进程...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    taskkill /F /PID %%a 2>nul
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3001') do (
    taskkill /F /PID %%a 2>nul
)
echo 完成!
echo.

echo [2/5] 删除锁文件...
if exist ".next\dev\lock" (
    del /F /Q ".next\dev\lock"
    echo 锁文件已删除
) else (
    echo 没有发现锁文件
)
echo.

echo [3/5] 清理.next缓存目录...
if exist ".next" (
    rmdir /S /Q ".next" 2>nul
    echo .next目录已清理
    timeout /t 2 /nobreak >nul
)
echo.

echo [4/5] 等待文件系统同步...
timeout /t 3 /nobreak >nul
echo 完成!
echo.

echo [5/5] 启动开发服务器...
echo.
echo ========================================
echo 准备启动，请等待...
echo 启动成功后，浏览器访问 http://localhost:3000
echo ========================================
echo.

npm run dev

pause

