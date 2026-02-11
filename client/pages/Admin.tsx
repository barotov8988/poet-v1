import Layout from "@/components/Layout";
import {
  Lock,
  BookOpen,
  Music,
  Image as ImageIcon,
  Settings,
} from "lucide-react";

export default function Admin() {
  return (
    <Layout>
      <section className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">
              Admin Panel
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Manage all content and configuration for your poetry portfolio.
            </p>
          </div>

          {/* Authentication Notice */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mb-12">
            <div className="flex items-start gap-4">
              <Lock className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-2">
                  Authentication Required
                </h3>
                <p className="text-yellow-700 text-sm">
                  This admin panel requires authentication. Currently, you're
                  viewing the interface template. Full authentication and
                  backend integration coming soon.
                </p>
              </div>
            </div>
          </div>

          {/* Admin Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: BookOpen,
                title: "Manage Poems",
                count: "250+",
                description: "Add, edit, and delete poems",
                color: "from-blue-500/10 to-blue-600/10",
              },
              {
                icon: BookOpen,
                title: "Manage Books",
                count: "12",
                description: "Manage publications and downloads",
                color: "from-purple-500/10 to-purple-600/10",
              },
              {
                icon: Music,
                title: "Manage Audiobooks",
                count: "8",
                description: "Upload and manage audio files",
                color: "from-red-500/10 to-red-600/10",
              },
              {
                icon: ImageIcon,
                title: "Manage Gallery",
                count: "120+",
                description: "Upload and organize photos",
                color: "from-green-500/10 to-green-600/10",
              },
              {
                icon: BookOpen,
                title: "Biography & Timeline",
                count: "1",
                description: "Edit life story and milestones",
                color: "from-yellow-500/10 to-yellow-600/10",
              },
              {
                icon: Settings,
                title: "Site Settings",
                count: "∞",
                description: "Configure site information",
                color: "from-gray-500/10 to-gray-600/10",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`bg-gradient-to-br ${item.color} rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300 cursor-not-allowed group`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-10 h-10 text-foreground opacity-60" />
                    <span className="text-2xl font-bold text-foreground/40">
                      {item.count}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {item.description}
                  </p>
                  <button className="w-full px-4 py-2 bg-foreground/5 text-foreground rounded-lg opacity-50 cursor-not-allowed text-sm font-medium">
                    Manage
                  </button>
                </div>
              );
            })}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-border p-12 mb-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-8">
              Dashboard Overview
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Total Poems", value: "250" },
                { label: "Published Books", value: "12" },
                { label: "Audiobooks", value: "8" },
                { label: "Gallery Images", value: "120" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-serif font-bold text-primary mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation Status */}
          <div className="bg-white rounded-xl border border-border p-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-8">
              Implementation Roadmap
            </h2>
            <div className="space-y-6">
              {[
                {
                  phase: "Phase 1: Foundation",
                  items: [
                    "User authentication system",
                    "Role-based access control",
                    "Basic CRUD operations",
                  ],
                  status: "In Progress",
                },
                {
                  phase: "Phase 2: Content Management",
                  items: [
                    "Poem editor with rich text",
                    "Book management with uploads",
                    "Audio file streaming setup",
                  ],
                  status: "Planning",
                },
                {
                  phase: "Phase 3: Advanced Features",
                  items: [
                    "Gallery management with categories",
                    "Timeline editor",
                    "Advanced analytics",
                  ],
                  status: "Planning",
                },
              ].map((phase) => (
                <div
                  key={phase.phase}
                  className="border border-border rounded-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      {phase.phase}
                    </h3>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        phase.status === "In Progress"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {phase.status}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 p-12 bg-white rounded-xl border-2 border-dashed border-primary/30 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              🔐 Admin authentication and CMS functionality coming soon!
            </p>
            <p className="text-muted-foreground mb-6">
              Continue prompting me to implement:
            </p>
            <ul className="text-muted-foreground space-y-1 text-sm mb-6">
              <li>• User authentication with secure login</li>
              <li>• Role-based access control (admin, editor, viewer)</li>
              <li>• Full CRUD operations for all content types</li>
              <li>• File upload and management system</li>
              <li>• Rich text editor for poems and articles</li>
              <li>• Real-time data storage with database integration</li>
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
