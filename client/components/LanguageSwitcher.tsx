import { useTranslation } from "@/context/I18nContext";

export default function LanguageSwitcher() {
  const { language } = useTranslation();

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-secondary/30 text-sm font-medium">
      <span className="w-5 h-5 flex items-center justify-center bg-primary text-primary-foreground rounded text-xs font-bold">
        {language.toUpperCase()}
      </span>
      <span className="text-foreground">Тоҷикӣ</span>
    </div>
  );
}
