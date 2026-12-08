@echo off
chcp 65001 >nul
cd /d "%~dp0"
setlocal EnableExtensions DisableDelayedExpansion

if "%~1"=="--serve" goto serve

where npm >nul 2>&1
if errorlevel 1 (
    echo 错误：找不到 npm。请安装 Node.js（包含 npm），并将其加入 PATH 后重试。
    pause
    exit /b 1
)

call :probe
if not errorlevel 1 goto open_browser

if exist "node_modules\" goto start_server
echo 首次运行，正在安装依赖，请稍候……
call npm install
if errorlevel 1 (
    echo 错误：依赖安装失败，请查看上方信息，检查网络及 Node.js / npm 后重试。
    pause
    exit /b 1
)

:start_server
echo 正在打开服务窗口，并等待预览就绪（最多 60 秒）……
start "StarLynk preview" cmd /d /s /k ""%~f0" --serve"
call :wait_for_server
if not errorlevel 1 goto open_browser

echo 错误：等待预览服务超时，请查看“StarLynk preview”服务窗口中的错误信息。
echo 请修复问题后重新双击本文件；此次不会打开浏览器。
pause
exit /b 1

:open_browser
start "" "http://127.0.0.1:5173/"
exit /b 0

:probe
powershell.exe -NoLogo -NoProfile -NonInteractive -Command "try { $null = Invoke-WebRequest -Uri 'http://127.0.0.1:5173/' -UseBasicParsing -TimeoutSec 1; exit 0 } catch { exit 1 }" >nul 2>&1
exit /b %errorlevel%

:wait_for_server
powershell.exe -NoLogo -NoProfile -NonInteractive -Command ^
    "$timer = [Diagnostics.Stopwatch]::StartNew();" ^
    "while ($timer.Elapsed.TotalSeconds -lt 60) {" ^
    "    $attemptMs = $timer.ElapsedMilliseconds;" ^
    "    try { $null = Invoke-WebRequest -Uri 'http://127.0.0.1:5173/' -UseBasicParsing -TimeoutSec 1; exit 0 } catch {}" ^
    "    $delayMs = [Math]::Min(1000 - ($timer.ElapsedMilliseconds - $attemptMs), 60000 - $timer.ElapsedMilliseconds);" ^
    "    if ($delayMs -gt 0) { Start-Sleep -Milliseconds ([int]$delayMs) }" ^
    "}; exit 1" >nul 2>&1
exit /b %errorlevel%

:serve
echo 预览地址：http://127.0.0.1:5173/
echo 关闭此窗口即可停止预览服务。
call npm run dev -- --host 127.0.0.1 --port 5173
exit /b %errorlevel%
