@echo off
powershell -NoProfile -Command "$d='%~dp0';$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop')+'\BoundAndCarved.lnk');$s.TargetPath=$d+'start.bat';$s.WorkingDirectory=$d;$s.IconLocation=$d+'bac.ico';$s.Save()"
pause
