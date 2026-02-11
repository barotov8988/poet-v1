import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Lock } from "lucide-react";

export default function AdminPage() {
  const { adminLogin, isAuthenticated } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    navigate("/admin/dashboard");
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(password)) {
      navigate("/admin/dashboard");
    } else {
      setError("Invalid password");
      setPassword("");
    }
  };

  return (
    <Layout>
      <section className="py-20 bg-background min-h-[80vh] flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-white rounded-xl border border-border p-12 shadow-lg">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Lock className="w-8 h-8 text-primary" />
              </div>
            </div>

            <h1 className="text-3xl font-serif font-bold text-foreground text-center mb-2">
              {t("adminPanel")}
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              {t("authenticationRequired")}
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t("password")}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-foreground"
                />
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                {t("login")}
              </button>
            </form>

            <p className="text-center text-xs text-muted-foreground mt-8">
              Demo password:{" "}
              <code className="bg-secondary px-2 py-1 rounded">admin123</code>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
