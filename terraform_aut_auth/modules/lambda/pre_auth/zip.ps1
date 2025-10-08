
Write-Host "Empacotando Lambda pre_auth.zip..."
if (Test-Path "../pre_auth.zip") { Remove-Item "../pre_auth.zip" -Force }
Compress-Archive -Path ./* -DestinationPath ../pre_auth.zip -Force
Write-Host "Pacote gerado em ../pre_auth.zip"
