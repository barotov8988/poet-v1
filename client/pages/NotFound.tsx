import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <div className="inline-block mb-6">
              <AlertCircle className="w-24 h-24 text-primary/50" />
            </div>
            <h1 className="text-7xl font-serif font-bold text-foreground mb-4">
              404
            </h1>
            <p className="text-2xl font-serif text-foreground mb-2">
              Page Not Found
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              The page you're looking for doesn't exist or may have been moved.
              Don't worry, we can help you find what you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300"
              >
                Return Home
              </Link>
              <a
                href="#help"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                Get Help
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
