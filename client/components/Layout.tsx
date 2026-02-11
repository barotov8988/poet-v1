import { Link } from "react-router-dom";
import {
  Menu,
  X,
  BookOpen,
  Book,
  Headphones,
  Image,
  User,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/context/I18nContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-primary via-primary to-primary/80 shadow-lg border-b-2 border-primary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-serif font-bold text-primary text-lg shadow-md group-hover:shadow-lg transition-shadow">
                ک
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-primary-foreground leading-tight">
                  Умари Хайём
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/poems"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                {t("poems")}
              </Link>
              <Link
                to="/books"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <Book className="w-4 h-4" />
                {t("books")}
              </Link>
              <Link
                to="/audiobooks"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <Headphones className="w-4 h-4" />
                Аудио
              </Link>
              <Link
                to="/gallery"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <Image className="w-4 h-4" />
                {t("gallery")}
              </Link>
              <Link
                to="/biography"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                {t("biography")}
              </Link>
              <div className="h-8 w-px bg-primary-foreground/30 mx-2" />
              <Link
                to="/admin"
                className="px-4 py-2 bg-accent text-primary font-bold rounded-lg text-sm hover:bg-accent/90 transition-colors duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                {t("admin")}
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-primary-foreground"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 flex flex-col gap-2 animate-slide-down">
              <Link
                to="/poems"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BookOpen className="w-4 h-4" />
                {t("poems")}
              </Link>
              <Link
                to="/books"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Book className="w-4 h-4" />
                {t("books")}
              </Link>
              <Link
                to="/audiobooks"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Headphones className="w-4 h-4" />
                Аудио
              </Link>
              <Link
                to="/gallery"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Image className="w-4 h-4" />
                {t("gallery")}
              </Link>
              <Link
                to="/biography"
                className="px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-white/10 rounded transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="w-4 h-4" />
                {t("biography")}
              </Link>
              <Link
                to="/admin"
                className="px-4 py-2 bg-accent text-primary font-bold rounded text-sm hover:bg-accent/90 transition-colors shadow-md flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Settings className="w-4 h-4" />
                {t("admin")}
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground mt-20 border-t-2 border-primary/30">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-serif font-bold text-primary text-sm">
                  ک
                </div>
                <h3 className="text-lg font-serif font-bold">
                  {t("poetsLegacy")}
                </h3>
              </div>
              <p className="text-sm opacity-90 leading-relaxed">
                мероси шоирӣ дар маҳфилҳои ҷовидон
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-accent font-bold">
                {t("explore")}
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/poems"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("poems")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/books"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("books")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/audiobooks"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("audiobooks")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("gallery")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-accent font-bold">
                Омӯзиш
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/biography"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("biography")}
                  </Link>
                </li>
                <li>
                  <a
                    href="#timeline"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("timeline")}
                  </a>
                </li>
                <li>
                  <a
                    href="#quotes"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("notableQuotes")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-accent font-bold">
                Пайвастан
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="#email"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    {t("email")}
                  </a>
                </li>
                <li>
                  <a
                    href="#social"
                    className="opacity-90 hover:text-accent transition-colors"
                  >
                    Манораҳои Иҷтимоӣ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8">
            <p className="text-center text-sm opacity-75">
              © {new Date().getFullYear()} Мероси Шоир. Ҳамаи ҳуқуқҳо ҳифз
              шудаанд.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
