#!/usr/bin/env python3
"""
Conversor simples de JFIF para PNG
Converte todos os arquivos .jfif em lote para PNG
"""

import os
from PIL import Image
from pathlib import Path

# Pastas de entrada e saída
INPUT_FOLDER = "input"
OUTPUT_FOLDER = "output"

def converter_jfif_para_png():
    """Converte todos os arquivos JFIF para PNG"""
    
    # Criar pasta de saída se não existir
    Path(OUTPUT_FOLDER).mkdir(exist_ok=True)
    
    # Listar todas as imagens JFIF
    arquivos_jfif = list(Path(INPUT_FOLDER).glob("*.jfif")) + list(Path(INPUT_FOLDER).glob("*.JFIF"))
    
    if not arquivos_jfif:
        print(f"❌ Nenhum arquivo .jfif encontrado em '{INPUT_FOLDER}'")
        return
    
    print(f"✓ Encontrados {len(arquivos_jfif)} arquivo(s) JFIF")
    print("-" * 50)
    
    convertidos = 0
    for arquivo_jfif in arquivos_jfif:
        try:
            # Abrir imagem JFIF
            img = Image.open(arquivo_jfif)
            
            # Converter para RGB se necessário (algumas imagens JFIF podem ter outros modos)
            if img.mode != 'RGB':
                img = img.convert('RGB')
            
            # Nome do arquivo de saída
            nome_arquivo = arquivo_jfif.stem + ".png"
            caminho_saida = Path(OUTPUT_FOLDER) / nome_arquivo
            
            # Salvar como PNG
            img.save(caminho_saida, "PNG", quality=95)
            
            print(f"✓ {arquivo_jfif.name} → {nome_arquivo}")
            convertidos += 1
            
        except Exception as e:
            print(f"✗ Erro ao converter {arquivo_jfif.name}: {e}")
    
    print("-" * 50)
    print(f"✓ Conversão concluída! {convertidos}/{len(arquivos_jfif)} arquivo(s) convertido(s)")
    print(f"✓ Arquivos salvos em: {OUTPUT_FOLDER}")

if __name__ == "__main__":
    print("🔄 Conversor JFIF → PNG")
    print("=" * 50)
    
    if not Path(INPUT_FOLDER).exists():
        print(f"⚠️  Pasta '{INPUT_FOLDER}' não encontrada. Criando...")
        Path(INPUT_FOLDER).mkdir(exist_ok=True)
        print(f"✓ Pasta '{INPUT_FOLDER}' criada!")
        print(f"📁 Coloque seus arquivos .jfif na pasta '{INPUT_FOLDER}' e execute novamente.")
    else:
        converter_jfif_para_png()
