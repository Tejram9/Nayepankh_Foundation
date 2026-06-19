$url = "https://nodejs.org/dist/v20.12.2/node-v20.12.2-win-x64.zip"
$zip = "d:\NayePankh\node-portable.zip"
$dest = "d:\NayePankh\node-portable"

Write-Host "Downloading Node.js v20.12.2..."
Invoke-WebRequest -Uri $url -OutFile $zip

Write-Host "Extracting zip archive..."
Expand-Archive -Path $zip -DestinationPath $dest

Write-Host "Cleaning up zip file..."
Remove-Item $zip

Write-Host "Node.js installation completed!"
