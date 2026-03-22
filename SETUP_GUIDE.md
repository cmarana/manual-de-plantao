# 🔧 Configuração do Clinical Companion

## Problema: Tela Preta/Branca

Se você estava vendo uma tela preta ou branca ao abrir o aplicativo, o problema era que **as credenciais do Supabase não estavam configuradas**.

## ✅ Como Resolver

### 1. **Adicionar Variáveis de Ambiente (.env.local)**

Já foi criado um arquivo `.env.local` com valores de teste. Para usar o aplicativo com autenticação real:

```bash
# Copie o arquivo .env.example
cp .env.example .env.local
```

### 2. **Configurar suas Credenciais do Supabase**

Edite o arquivo `.env.local` e adicione suas credenciais:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

Como encontrar essas credenciais:
1. Vá para https://app.supabase.com
2. Selecione seu projeto
3. Vá para **Settings → API**
4. Copie a URL do projeto e a chave anônima (anon key)

### 3. **Reiniciar o Servidor**

Após adicionar as credenciais, o servidor Vite deve reiniciar automaticamente (ou execute `npm run dev` novamente).

## 🚀 Iniciando o Projeto

```bash
# Instalar dependências
npm install
# ou
bun install

# Iniciar servidor de desenvolvimento
npm run dev
# ou
bun run dev
```

O aplicativo estará disponível em `http://localhost:8080` (ou a próxima porta disponível).

## 📋 O que foi Corrigido

- ✅ Supabase client agora é inicializado corretamente com as variáveis de ambiente
- ✅ AuthContext agora fornece estado de carregamento real
- ✅ Verificações seguras para quando Supabase não está configurado
- ✅ Mensagens de erro claras no UI quando há problemas de configuração
- ✅ App renderiza a página de autenticação mesmo sem credenciais

## ⚙️ Modo Desenvolvimento (Sem Autenticação)

Se quiser développar sem a autenticação real:

1. Deixe o `.env.local` com as credenciais de placeholder
2. O app vai carregar a página de autenticação normalmente
3. Você pode ver a estrutura da aplicação e desenvolver componentes

## 📝 Notas

- As variáveis de ambiente começam com `VITE_` porque este é um projeto Vite
- O arquivo `.env.local` é ignorado pelo git (segurança)
- Use `.env.example` como referência para quais variáveis são necessárias
