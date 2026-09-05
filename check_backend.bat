@echo off
echo Checking if backend server is running...
echo.

powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/' -Method GET -TimeoutSec 5; Write-Host 'SUCCESS: Backend is running!' -ForegroundColor Green; Write-Host ''; Write-Host 'Response:'; $response.Content } catch { Write-Host 'ERROR: Backend is NOT running!' -ForegroundColor Red; Write-Host ''; Write-Host 'Please start the backend server:'; Write-Host '  cd backend'; Write-Host '  start_backend.bat'; Write-Host ''; Write-Host 'Error details:' $_.Exception.Message }"

echo.
echo Checking jobs endpoint...
echo.

powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/api/jobs/' -Method GET -TimeoutSec 5; Write-Host 'SUCCESS: Jobs endpoint is accessible!' -ForegroundColor Green; Write-Host ''; Write-Host 'Response:'; $response.Content } catch { Write-Host 'ERROR: Jobs endpoint is NOT accessible!' -ForegroundColor Red; Write-Host ''; Write-Host 'Error details:' $_.Exception.Message }"

echo.
pause
