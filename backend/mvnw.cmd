@echo off
set "MAVEN_CMD=%~dp0.maven\apache-maven-3.9.6\bin\mvn.cmd"
if not exist "%MAVEN_CMD%" (
    echo [ERROR] Maven not found in .maven directory. Running run-backend.ps1 first...
    powershell -ExecutionPolicy Bypass -File "%~dp0run-backend.ps1"
)
"%MAVEN_CMD%" %*
