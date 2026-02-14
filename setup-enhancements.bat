@echo off
echo ================================
echo Portfolio Enhancements Setup
echo ================================
echo.

echo Step 1: Generating Prisma Client...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ERROR: Prisma generate failed!
    pause
    exit /b 1
)

echo.
echo Step 2: Pushing database changes...
call npx prisma db push
if %errorlevel% neq 0 (
    echo ERROR: Database push failed!
    pause
    exit /b 1
)

echo.
echo Step 3: Seeding demo data...
call npx tsx prisma/seed-features.ts
if %errorlevel% neq 0 (
    echo Warning: Seed failed, continuing anyway...
)

echo.
echo ================================
echo Setup Complete! ✓
echo ================================
echo.
echo Now run: npm run dev
echo.
pause
