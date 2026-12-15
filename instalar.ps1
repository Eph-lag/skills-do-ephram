# Instala as skills em ~/.claude/skills SEM substituir nenhuma que já exista (Windows).
# Uso: clique com o botão direito > "Executar com o PowerShell", ou: powershell -ExecutionPolicy Bypass -File instalar.ps1
$destino = Join-Path $HOME ".claude\skills"
New-Item -ItemType Directory -Force $destino | Out-Null
$novas = 0; $puladas = 0
Get-ChildItem (Join-Path $PSScriptRoot "skills") -Directory | ForEach-Object {
    $alvo = Join-Path $destino $_.Name
    if (Test-Path $alvo) { $puladas++ } else { Copy-Item $_.FullName $alvo -Recurse; $novas++ }
}
Write-Host "Pronto: $novas skills novas instaladas. $puladas voce ja tinha e ficaram do jeito que estavam."
Write-Host "Feche e abra o Claude Code para ele enxergar as novas."
