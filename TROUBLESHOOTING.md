# 🐛 Troubleshooting - Problemas Comuns

## ❌ Erro: "Failed to Fetch"

### Causa:
Você tentou usar a IA Clínica, Gerador de Prescrições ou Verificador de Interações sem configurar o Supabase.

### Solução:

#### Opção 1: Ignorar por Enquanto (Desenvolvimento)
- Continue explorando as outras funcionalidades
- Veja os medicamentos, protocolos, calculadoras, etc.
- Depois configure Supabase quando quiser usar IA

#### Opção 2: Configurar Supabase Agora (Recomendado)

1. Vá para https://supabase.com
2. Crie uma conta/login
3. Crie um novo projeto
4. Vá em **Settings → API**
5. Copie:
   - **Project URL** → Cole em `.env.local` como `VITE_SUPABASE_URL`
   - **Anon Key** → Cole em `.env.local` como `VITE_SUPABASE_ANON_KEY`

Exemplo:
```env
VITE_SUPABASE_URL=https://xyzxyzxyz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

6. Salve o arquivo
7. O servidor reinicia automaticamente
8. Recarregue a página
9. Agora "IA Clínica" funcionará!

---

## ❌ Erro: "Tela Preta/Branca ao Abrir"

### Causa:
Arquivo Supabase client estava retornando `null`

### Status:
✅ **CORRIGIDO** - A aplicação agora funciona em modo desenvolvimento

### Se ainda ocorrer:
1. Pressione `F12` para abrir Developer Tools
2. Vá para a aba **Console**
3. Copie qualquer mensagem de erro
4. Nos avise!

---

## ❌ Erro: "Não Consigo Fazer Login"

### Tente:

1. **Recarregue a página** (Ctrl + Shift + R)
2. **Digite qualquer email** - em desenvolvimento, qualquer um funciona
3. **Digite qualquer senha** - não precisa estar em `.env.local`
4. Clique em **"Entrar"**

### Se ainda não funcionar:
1. Abra o browser DevTools (F12)
2. Vá para **Console**
3. Se houver mensagens vermelhas, copie-as
4. Nos mande a mensagem de erro!

---

## ❌ Erro: "Botões de Google/Apple Desabilitados"

### Causa:
Você não tem credenciais Supabase/Lovable configuradas

### Por que?
Login via redes sociais precisa de autenticação real no Supabase

### Como funciona em dev:
- Use a caixa de email/senha normalmente
- Qualquer email serve para teste
- Ignore os botões de Google/Apple por enquanto

---

## ❌ Erro: "404 Not Found" na IA

### Causa:
A edge function do Supabase não encontrada

### Situações:
1. **Supabase configurado mas função não existe:** 
   - A função `clinical-ai` não foi deployada
   - Veja a pasta `supabase/functions/clinical-ai`
   
2. **Supabase não configurado:**
   - Use a opção "Configurar Supabase Agora" acima

---

## ✅ Como Saber se Está Tudo OK

Quando abre a página de login, você deve ver:

1. **Ícone de estetoscópio** no topo
2. **"Manual de Plantão"** como título
3. **Aviso amarelo** (se em modo dev)
4. **Campos de Email e Senha**
5. **Botões de Google/Apple** (podem estar desabilitados)
6. **Seção com 6 features** em cards

Se vê tudo isso = ✅ Está funcionando!

---

## 📱 Teste Rápido

```bash
# 1. Iniciar servidor
npm run dev

# 2. Abrir no browser
http://localhost:8081

# 3. Na página de login:
Email: teste@test.com
Senha: 123456

# 4. Clique em "Entrar"

# 5. Se vê lista de medicamentos/protocolos = ✅ OK!
```

---

## 🔧 Precisa de Mais Ajuda?

- Verifique o console do navegador (F12 → Console)
- Leia o arquivo [DEV_GUIDE.md](DEV_GUIDE.md)
- Leia o arquivo [SETUP_GUIDE.md](SETUP_GUIDE.md)

Conseguiu resolver? 🎉
