# 🖼️ Conversor JFIF → PNG

Conversor web simples, bonito e rápido de imagens JFIF para PNG em lote.

## 🚀 Como usar

### Opção 1: Web App (Recomendado) ✨

**1️⃣ Instalar dependências:**
```bash
npm install
```

**2️⃣ Iniciar servidor:**
```bash
npm start
```

**3️⃣ Abrir navegador:**
- Acesse `http://localhost:3000`
- Arraste seus arquivos JFIF ou clique para selecionar
- Download automático dos arquivos PNG!

### Opção 2: Script Python (CLI)

**1️⃣ Instalar dependência:**
```bash
pip install pillow
```

**2️⃣ Colocar imagens:**
- Coloque seus arquivos `.jfif` na pasta `input/`

**3️⃣ Executar:**
```bash
python converter.py
```

**4️⃣ Pegar resultados:**
- Suas imagens estarão em `output/`

## 📁 Estrutura do Projeto

```
jfif-png/
├── server.js             # Backend Node.js + Express
├── public/
│   ├── index.html        # Interface web
│   ├── style.css         # Estilos (Windows Phone inspired)
│   └── script.js         # Lógica frontend
├── package.json          # Dependências npm
├── converter.py          # Script Python (alternativa)
├── converter.bat         # Executável Windows
├── input/                # Pasta para imagens JFIF (Python)
├── output/               # Pasta com PNGs convertidas (Python)
└── README.md             # Este arquivo
```

## ✨ Características Web

✓ Interface moderna e responsiva  
✓ Design inspirado em Windows Phone  
✓ Drag & drop para upload  
✓ Conversão em tempo real  
✓ Download individual ou em ZIP  
✓ Suporta múltiplos formatos (JFIF, JPG, JPEG)  
✓ Feedback visual com progresso  

## 💻 Requisitos

### Web App:
- Node.js 14+ 
- npm ou yarn
- Navegador moderno

### Script Python:
- Python 3.6+
- Pillow

## 🎨 Design

A interface web é inspirada no design limpo e vibrante do **Windows Phone**, com:
- Cores modernas e contrastantes
- Animações suaves
- Layout responsivo (desktop e mobile)
- Ícones intuitivos

---

**Pronto!** 🎉 Converta suas imagens em poucos cliques!
