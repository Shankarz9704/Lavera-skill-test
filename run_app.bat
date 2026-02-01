@echo off
title Laravel Skill Test Server
echo Starting Laravel Server...
echo.
echo URL: http://127.0.0.1:8000
echo.
echo Press Ctrl+C to stop the server.
echo.

:: Add PHP to PATH for this session
set PATH=C:\php;%PATH%

:: Clear cache to avoid errors
del /f /q bootstrap\cache\*.php 2>nul

:: Try to run via Artisan first, fallback to PHP built-in if it fails
php artisan serve --host=127.0.0.1 --port=8000
if %errorlevel% neq 0 (
    echo.
    echo 'artisan serve' failed. Falling back to PHP built-in server...
    php -S 127.0.0.1:8000 -t public
)


:: Keep the window open so the server doesn't die
cmd /k
