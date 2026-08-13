# run-backend.ps1
# This script downloads Maven locally and runs the Spring Boot application.

$MAVEN_VERSION = "3.9.6"
$MAVEN_ZIP = "apache-maven-$MAVEN_VERSION-bin.zip"
$MAVEN_URL = "https://archive.apache.org/dist/maven/maven-3/$MAVEN_VERSION/binaries/$MAVEN_ZIP"
$TARGET_BASE = "$PSScriptRoot\.maven"
$EXTRACTED_DIR = "$TARGET_BASE\apache-maven-$MAVEN_VERSION"

# --- 1. Database Configuration ---
# If using Supabase, uncomment and fill these:
# $env:DB_HOST = "your-host.supabase.co"
# $env:DB_NAME = "postgres"
# $env:DB_USER = "postgres"
# $env:DB_PASSWORD = "your-password"

# --- 2. Maven Check & Download ---
if (-not (Test-Path "$EXTRACTED_DIR\bin\mvn.cmd")) {
    if (-not (Test-Path $TARGET_BASE)) {
        New-Item -ItemType Directory -Force -Path $TARGET_BASE | Out-Null
    }
    
    $ZIP_PATH = "$TARGET_BASE\$MAVEN_ZIP"
    if (-not (Test-Path $ZIP_PATH) -or (Get-Item $ZIP_PATH).Length -lt 1mb) {
        Write-Host "Downloading Maven $MAVEN_VERSION..." -ForegroundColor Cyan
        $ProgressPreference = 'SilentlyContinue'
        Invoke-WebRequest -Uri $MAVEN_URL -OutFile $ZIP_PATH
    }
    
    Write-Host "Extracting Maven..." -ForegroundColor Cyan
    try {
        Expand-Archive -Path $ZIP_PATH -DestinationPath $TARGET_BASE -Force
    } catch {
        Write-Host "Extraction failed! Retrying download..." -ForegroundColor Yellow
        Remove-Item $ZIP_PATH -Force
        Invoke-WebRequest -Uri $MAVEN_URL -OutFile $ZIP_PATH
        Expand-Archive -Path $ZIP_PATH -DestinationPath $TARGET_BASE -Force
    }
    Remove-Item $ZIP_PATH -ErrorAction SilentlyContinue
}

$MVN_CMD = "$EXTRACTED_DIR\bin\mvn.cmd"

Write-Host "Starting Spring Boot Application..." -ForegroundColor Green
& $MVN_CMD spring-boot:run -X
