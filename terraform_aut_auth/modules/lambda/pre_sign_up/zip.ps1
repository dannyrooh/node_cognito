
Write-Host "Empacotando Lambda pre_sign_up.zip..."
if (Test-Path "../pre_sign_up.zip") { Remove-Item "../pre_sign_up.zip" -Force }
Compress-Archive -Path ./* -DestinationPath ../pre_sign_up.zip -Force
Write-Host "Pacote gerado em ../pre_sign_up.zip"
