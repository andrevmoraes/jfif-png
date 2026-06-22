# 🚀 Deploy no Vercel

## Opção 1: Pelo GitHub (Mais fácil - Recomendado)

### 1️⃣ Fazer Push do Projeto para GitHub

```bash
git init
git add .
git commit -m "Conversor JFIF para PNG - Web App"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/jfif-png.git
git push -u origin main
```

### 2️⃣ Fazer Deploy no Vercel

1. Acesse: https://vercel.com
2. Faça login com GitHub
3. Clique em **"Add New Project"**
4. Selecione seu repositório `jfif-png`
5. Clique em **Deploy**
6. Pronto! Seu app está no ar! 🎉

---

## Opção 2: Pelo Vercel CLI (Via Terminal)

### 1️⃣ Instalar Vercel CLI

```bash
npm install -g vercel
```

### 2️⃣ Fazer Deploy

```bash
cd c:\Users\andre\Repositories\jfif-png
vercel
```

3. Siga as instruções no terminal
4. Seu app será publicado automaticamente!

---

## 📝 URL do Seu App

Após o deploy, você receberá uma URL como:
```
https://jfif-png.vercel.app
```

Compartilhe com qualquer um!

---

## ⚙️ Configuração Automática

Os arquivos já estão configurados:
- ✓ `vercel.json` - Configuração do Vercel
- ✓ `.vercelignore` - Arquivos ignorados
- ✓ `package.json` - Scripts otimizados
- ✓ `server.js` - Compatível com Vercel

---

## 💡 Notas

- Vercel é **gratuito** para projetos pequenos
- O app terá um tempo de cold start pequeno (normal)
- Arquivos são limpos automaticamente entre requisições
- Para produção, considere adicionar um banco de dados para histórico

---

**Qualquer dúvida, é só me chamar!** 🎯
