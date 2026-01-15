@echo off
echo Building React App...
call npm run build
echo.
echo Starting server on http://localhost:8080
cd dist
if command -v python (
    python -m http.server 8080
) else (
    npx http-server -p 8080 -o
)
pause
