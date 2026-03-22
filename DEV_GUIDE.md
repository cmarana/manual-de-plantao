# 🚀 Como Usar - Modo Desenvolvimento vs Produção

## ✅ MODO DESENVOLVIMENTO (Agora Funcionando)

### Para fazer login:
1. Qualquer **e-mail** é válido
2. Qualquer **senha** é válida (ou deixe em branco em modo dev)
3. Clique em **"Entrar"** ou **"Cadastrar"**
4. Você entrará no aplicativo em modo de teste

**Nota:** Um aviso amarelo aparecerá dizendo que está em modo desenvolvimento.

## ⚠️ Erro "Failed to Fetch" - Features que Precisam de Supabase

### Quais funcionalidades não funcionam em dev (sem Supabase configurado):
- ❌ IA Clínica (página `/clinical-ai`)
- ❌ Gerador de Prescrições (botão na tela)
- ❌ Verificador de Interações Medicamentosas
- ✅ Tudo mais funciona normalmente!

### Por que?
A IA Clínica usa uma "edge function" do Supabase que precisa estar hospedada. Em modo desenvolvimento, você verá a mensagem:

> "IA Clínica não está disponível em modo desenvolvimento. Configure suas credenciais do Supabase."

### Como resolver?
Configure suas credenciais reais do Supabase (veja seção abaixo).

## 🔐 MODO PRODUÇÃO (Com Supabase Real)

Para autenticação real em produção:

### 1. Criar conta no Supabase
- Vá para https://supabase.com
- Crie um novo projeto (gratuito)

### 2. Pegar as credenciais
- Vá para **Settings → API**
- Copie:
  - `Project URL` (VITE_SUPABASE_URL)
  - `Anon Key` (VITE_SUPABASE_ANON_KEY)

### 3. Configurar `.env.local`
```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJH...
```

### 4. Reiniciar o servidor
```bash
npm run dev
# ou
bun run dev
```

## 🧪 Testando

### Desenvolvimento (Agora):
```bash
npm run dev
# Vá para http://localhost:8081
# Digite qualquer email e senha
# Clique em "Entrar"
```

### Produção:
```bash
npm run build
npm run preview
```

## 📝 Status da Aplicação

| Feature | Status | Notas |
|---------|--------|-------|
| Exibição da app | ✅ Funcionando | Sem tela preta/branca |
| Login/Cadastro | ✅ Funcionando | Modo desenvolvimento |
| Autenticação Real | 🔄 Configurável | Precisa de credenciais Supabase |
| Logout | ✅ Funcionando | Limpa dados locais |
| Rotas Protegidas | ✅ Funcionando | Redireciona se não autenticado |
| IA Clínica | ❌ Dev | ✅ Produção |
| Prescrições | ❌ Dev | ✅ Produção |
| Interações Med. | ❌ Dev | ✅ Produção |
| Medicamentos | ✅ Funcionando | Status local |
| Protocolos | ✅ Funcionando | Status local |
| Calculadoras | ✅ Funcionando | Status local |

## 💡 Próximas Etapas

1. **Agora:** Explore o aplicativo em modo desenvolvimento
2. **Depois:** Configure Supabase para autenticação real e IA
3. **Deploy:** Use `npm run build` para produção

Consegue fazer login agora? 🎉
