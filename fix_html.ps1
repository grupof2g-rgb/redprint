$file = "g:\Meu Drive\1 - F2G - FABRICA\CRIAÇÃO\SITE\produto-gelados.html"
$bytes = [System.IO.File]::ReadAllBytes($file)
$content = [System.Text.Encoding]::Default.GetString($bytes)

# Corrigir codificação
$content = $content -replace "\[\?cone", "[Ícone"
$content = $content -replace "Prote\?\?o", "Proteção"
$content = $content -replace "Plastifica\?\?o", "Plastificação"
$content = $content -replace "Op\?es", "Opções"
$content = $content -replace "A\?a\?", "Açaí"
$content = $content -replace "Ol\?,", "Olá,"
$content = $content -replace "pre\?o", "preço"
$content = $content -replace "Cria\?\?o", "Criação"
$content = $content -replace "Atendimento e Or\?amentos", "Atendimento e Orçamentos"
$content = $content -replace "Solu\?ões", "Soluções"
$content = $content -replace "panifica\?\?o", "panificação"
$content = $content -replace "cal\?ados", "calçados"
$content = $content -replace "pe\?as", "peças"
$content = $content -replace "Pe\?as", "Peças"
$content = $content -replace "Cal\?ados", "Calçados"
$content = $content -replace "Panifica\?\?o", "Panificação"

# The issue is the duplicate IDs injected by mistake:
$content = $content.Replace('<div class="config-options-row" id="row-formato">
                            <div class="config-option-box selected">
                                <div
                                    style="height: 80px; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                </div>
                                <span class="config-option-name">Tampa em Duplex 200g + Onda E Parda</span>',
'<div class="config-options-row">
                            <div class="config-option-box selected">
                                <div
                                    style="height: 80px; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                </div>
                                <span class="config-option-name">Tampa em Duplex 200g + Onda E Parda</span>')

$content = $content.Replace('<div class="config-option-box" data-value="2L">
                                <div
                                    style="height: 80px; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                </div>
                                <span class="config-option-name">Fundo em Duplex 200g + Onda B Parda</span>',
'<div class="config-option-box">
                                <div
                                    style="height: 80px; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                </div>
                                <span class="config-option-name">Fundo em Duplex 200g + Onda B Parda</span>')

$content = $content.Replace('<div class="config-options-row" id="row-formato">
                            <div class="config-option-box selected" style="max-width: 250px;">
                                <div
                                    style="height: 80px; display: flex; align-items: center; justify-content: center; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                    <i class="ph ph-prohibit" style="font-size: 2rem; color: #aaa;"></i>
                                </div>
                                <span class="config-option-name">Sem Extra</span>',
'<div class="config-options-row">
                            <div class="config-option-box selected" style="max-width: 250px;">
                                <div
                                    style="height: 80px; display: flex; align-items: center; justify-content: center; background: #f0f0f0; margin-bottom: 10px; border-radius: 4px;">
                                    <i class="ph ph-prohibit" style="font-size: 2rem; color: #aaa;"></i>
                                </div>
                                <span class="config-option-name">Sem Extra</span>')

[System.IO.File]::WriteAllText($file, $content, [System.Text.Encoding]::UTF8)
Write-Output "Fixed file"
