import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Stethoscope, Zap, Pill, ClipboardList, Calculator, Shield, Clock, Search, Database } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const features = [
  { icon: Zap, label: "Protocolos de Emergência", desc: "PCR, Sepse, IAM, AVC com fluxogramas interativos" },
  { icon: Pill, label: "Medicações Completas", desc: "Doses adulto/pediátrica, diluição e vias" },
  { icon: ClipboardList, label: "Prescrições Prontas", desc: "Copie e use no plantão em segundos" },
  { icon: Calculator, label: "Calculadoras Médicas", desc: "Glasgow, Wells, SOFA, CHA2DS2 e mais" },
  { icon: Shield, label: "Diagnóstico por Sintoma", desc: "Hipóteses, exames e conduta baseada em evidência" },
  { icon: Clock, label: "Modo Plantão", desc: "Acesso rápido — menos cliques, condutas diretas" },
];

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const [resetMode, setResetMode] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!supabase) {
      console.warn("Supabase not configured - running in development mode");
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) navigate("/", { replace: true });
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate("/", { replace: true });
    }).catch((error) => {
      console.error("Auth error:", error);
    });
    return () => subscription?.unsubscribe?.();
  }, [navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if Supabase is properly configured (not placeholder values)
    const isSupabaseConfigured = 
      import.meta.env.VITE_SUPABASE_URL && 
      !import.meta.env.VITE_SUPABASE_URL.includes("placeholder") &&
      import.meta.env.VITE_SUPABASE_ANON_KEY &&
      !import.meta.env.VITE_SUPABASE_ANON_KEY.includes("placeholder");

    // Development mode: allow login without real Supabase
    if (!supabase || !isSupabaseConfigured) {
      setLoading(true);
      try {
        if (!email) {
          toast({ title: "Erro", description: "Por favor, digite um e-mail", variant: "destructive" });
          setLoading(false);
          return;
        }

        // Store user in localStorage for demo purposes
        const devUser = {
          id: "dev-" + Date.now(),
          email: email,
          user_metadata: { email: email }
        };
        localStorage.setItem("__dev_user", JSON.stringify(devUser));
        console.log("Dev user set:", devUser);
        
        // Small delay to ensure localStorage is persisted before navigation
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 100);
      } catch (err: any) {
        toast({ title: "Erro", description: err.message, variant: "destructive" });
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      if (resetMode) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast({ title: "E-mail enviado", description: "Verifique sua caixa de entrada para redefinir a senha." });
        setResetMode(false);
      } else if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast({ title: "Conta criada!", description: "Verifique seu e-mail para confirmar o cadastro." });
      }
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "google" | "apple") => {
    const isSupabaseConfigured = 
      import.meta.env.VITE_SUPABASE_URL && 
      !import.meta.env.VITE_SUPABASE_URL.includes("placeholder");

    if (!supabase || !isSupabaseConfigured) {
      toast({ 
        title: "Não disponível", 
        description: "Login social requer configuração do Supabase. Use email/senha para continuar em modo desenvolvimento.", 
        variant: "destructive" 
      });
      return;
    }

    setSocialLoading(provider);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.error) throw result.error;
    } catch (err: any) {
      toast({ title: "Erro", description: err.message || "Falha ao conectar", variant: "destructive" });
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Development mode banner */}
      {!supabase && (
        <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3">
          <p className="text-sm text-yellow-800 max-w-sm mx-auto">
            <strong>⚠️ Modo Desenvolvimento:</strong> Para usar autenticação real, configure suas credenciais do Supabase em <code className="bg-yellow-100 px-1 rounded">.env.local</code>
          </p>
          <button
            onClick={() => navigate("/data-recovery")}
            className="mt-2 text-xs text-blue-600 hover:text-blue-800 underline"
          >
            🔍 Verificar dados salvos no navegador
          </button>
        </div>
      )}
      
      {/* Hero section */}
      <div className="bg-primary text-primary-foreground px-6 pt-12 pb-8 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mb-4">
          <Stethoscope size={32} className="text-primary-foreground" />
        </div>
        <h1 className="font-heading text-2xl font-bold">Manual de Plantão</h1>
        <p className="text-primary-foreground/80 text-sm mt-1 max-w-xs mx-auto">
          Guia médico rápido para plantão e emergência
        </p>
      </div>

      {/* Features */}
      <div className="px-4 -mt-4">
        <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
          {features.map((f, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-3 flex gap-2 items-start">
              <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center shrink-0">
                <f.icon size={14} className="text-accent-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-heading font-semibold text-[10px] leading-tight">{f.label}</p>
                <p className="text-[9px] text-muted-foreground leading-tight mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auth form */}
      <div className="px-4 py-6 max-w-sm mx-auto">
        <Card>
          <CardHeader className="text-center pb-3">
            <CardTitle className="font-heading text-base">
              {resetMode ? "Recuperar senha" : isLogin ? "Entrar" : "Criar conta"}
            </CardTitle>
            <CardDescription className="text-xs">
              {resetMode ? "Digite seu e-mail para receber o link" : isLogin ? "Acesse sua conta para continuar" : "Cadastre-se gratuitamente"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {!resetMode && (
              <>
                <div className="space-y-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2 h-10"
                    onClick={() => handleSocialLogin("google")}
                    disabled={!supabase || socialLoading !== null}
                    title={!supabase ? "Configure Supabase para usar login social" : ""}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    {socialLoading === "google" ? "Conectando..." : "Google"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2 h-10"
                    onClick={() => handleSocialLogin("apple")}
                    disabled={!supabase || socialLoading !== null}
                    title={!supabase ? "Configure Supabase para usar login social" : ""}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    {socialLoading === "apple" ? "Conectando..." : "Apple"}
                  </Button>
                </div>
                <div className="flex items-center gap-3">
                  <Separator className="flex-1" />
                  <span className="text-[10px] text-muted-foreground">ou com e-mail</span>
                  <Separator className="flex-1" />
                </div>
              </>
            )}

            <form onSubmit={handleAuth} className="space-y-3">
              <Input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10"
              />
              {!resetMode && (
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="h-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              )}
              <Button type="submit" className="w-full h-10" disabled={loading}>
                {loading ? "Aguarde..." : resetMode ? "Enviar link" : isLogin ? "Entrar" : "Cadastrar"}
              </Button>
            </form>

            <div className="text-center space-y-1.5">
              {!resetMode && isLogin && (
                <button onClick={() => setResetMode(true)} className="text-[10px] text-muted-foreground hover:text-primary">
                  Esqueceu a senha?
                </button>
              )}
              <p className="text-[10px] text-muted-foreground">
                {resetMode ? (
                  <button onClick={() => setResetMode(false)} className="text-primary hover:underline">Voltar ao login</button>
                ) : isLogin ? (
                  <>Não tem conta?{" "}<button onClick={() => setIsLogin(false)} className="text-primary hover:underline">Cadastre-se</button></>
                ) : (
                  <>Já tem conta?{" "}<button onClick={() => setIsLogin(true)} className="text-primary hover:underline">Entrar</button></>
                )}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
