import { useEffect, useState } from "react";

export default function DataRecovery() {
  const [localStorageData, setLocalStorageData] = useState<Record<string, any>>({});
  const [sessionStorageData, setSessionStorageData] = useState<Record<string, any>>({});

  useEffect(() => {
    // Check localStorage
    const localData: Record<string, any> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        try {
          localData[key] = JSON.parse(localStorage.getItem(key) || "");
        } catch {
          localData[key] = localStorage.getItem(key);
        }
      }
    }
    setLocalStorageData(localData);

    // Check sessionStorage
    const sessionData: Record<string, any> = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key) {
        try {
          sessionData[key] = JSON.parse(sessionStorage.getItem(key) || "");
        } catch {
          sessionData[key] = sessionStorage.getItem(key);
        }
      }
    }
    setSessionStorageData(sessionData);
  }, []);

  const clearAllData = () => {
    if (confirm("Tem certeza que quer limpar TODOS os dados salvos?")) {
      localStorage.clear();
      sessionStorage.clear();
      window.location.reload();
    }
  };

  const exportData = () => {
    const data = {
      localStorage: localStorageData,
      sessionStorage: sessionStorageData,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen p-4 bg-background text-foreground">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">🔍 Diagnóstico de Dados - Manual de Plantão</h1>

        <div className="grid gap-6">
          {/* LocalStorage */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">💾 LocalStorage (Dados Permanentes)</h2>
            {Object.keys(localStorageData).length === 0 ? (
              <p className="text-muted-foreground">Nenhum dado encontrado no localStorage</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(localStorageData).map(([key, value]) => (
                  <div key={key} className="bg-muted p-3 rounded">
                    <strong className="text-primary">{key}:</strong>
                    <pre className="mt-1 text-sm overflow-x-auto">
                      {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SessionStorage */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">🕒 SessionStorage (Dados Temporários)</h2>
            {Object.keys(sessionStorageData).length === 0 ? (
              <p className="text-muted-foreground">Nenhum dado encontrado no sessionStorage</p>
            ) : (
              <div className="space-y-2">
                {Object.entries(sessionStorageData).map(([key, value]) => (
                  <div key={key} className="bg-muted p-3 rounded">
                    <strong className="text-primary">{key}:</strong>
                    <pre className="mt-1 text-sm overflow-x-auto">
                      {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-3">🛠️ Ações</h2>
            <div className="flex gap-3">
              <button
                onClick={exportData}
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
              >
                📥 Exportar Backup
              </button>
              <button
                onClick={clearAllData}
                className="px-4 py-2 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90"
              >
                🗑️ Limpar Tudo
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">ℹ️ Informações</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• <strong>LocalStorage</strong>: Dados permanentes (notas, favoritos, configurações)</li>
              <li>• <strong>SessionStorage</strong>: Dados temporários (perdem ao fechar aba)</li>
              <li>• Se seus dados não aparecem aqui, podem ter sido perdidos</li>
              <li>• Faça backup regular dos dados importantes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}