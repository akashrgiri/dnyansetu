@echo off
setlocal enabledelayedexpansion

:: Create the header for the CSV
echo File Name,Full Path > FileList.csv

:: Loop through every file in the current folder
for %%f in (*.*) do (
    set "fname=%%~nf"
    set "fpath=%%~ff"
    
    :: Skip the script itself and the output file
    if not "%%~nxf"=="%~nx0" if not "%%~nxf"=="FileList.csv" (
        echo !fname!,!fpath! >> FileList.csv
    )
)

echo Success! Extension-free list generated.
pause