# Ferramentas de preflight
Executar no PowerShell dentro desta pasta: powershell -ExecutionPolicy Bypass -File scripts/preflight.ps1
Verificador direto e independente de instalações externas: python scripts/verify_assets.py
Validação de direitos/licenças, anatomia, voz e publicação requer revisão humana mesmo quando hashes passam. Todos os arquivos binários pertencem a assets/private/ (ou assets/licensed/ para bibliotecas registradas), ignorados pelo Git.
