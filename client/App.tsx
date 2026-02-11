import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "@/context/I18nContext";
import { AdminProvider } from "@/context/AdminContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Poems from "./pages/Poems";
import PoemDetail from "./pages/PoemDetail";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Audiobooks from "./pages/Audiobooks";
import AudiobookDetail from "./pages/AudiobookDetail";
import Gallery from "./pages/Gallery";
import Biography from "./pages/Biography";
import AdminPage from "./pages/AdminPage";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();

export default function App() {
  return (
    <BrowserRouter>
      <I18nProvider>
        <AdminProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/poems" element={<Poems />} />
                <Route path="/poem/:id" element={<PoemDetail />} />
                <Route path="/books" element={<Books />} />
                <Route path="/book/:id" element={<BookDetail />} />
                <Route path="/audiobooks" element={<Audiobooks />} />
                <Route path="/audiobook/:id" element={<AudiobookDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/biography" element={<Biography />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </TooltipProvider>
          </QueryClientProvider>
        </AdminProvider>
      </I18nProvider>
    </BrowserRouter>
  );
}
