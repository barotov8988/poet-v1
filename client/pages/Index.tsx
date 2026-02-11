import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { BookOpen, Music, Image, Feather, Quote } from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/20 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-6">
                Echoes of
                <span className="text-primary"> Eternity</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Discover profound poetry that transcends time. Explore a
                lifetime of verse, stories, and artistic expression crafted with
                passion and precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/poems"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 inline-block"
                >
                  Explore Poems
                </Link>
                <Link
                  to="/biography"
                  className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 inline-block"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="animate-fade-in hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
                <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/20">
                  <Feather className="w-24 h-24 text-primary/30 mb-6" />
                  <p className="text-2xl font-serif text-foreground leading-relaxed italic">
                    "Words are the wings of the soul, carrying us to realms
                    beyond the ordinary."
                  </p>
                  <p className="text-right text-primary font-semibold mt-6">
                    — The Poet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Poems Section */}
      <section className="py-20 bg-gradient-to-b from-[#F5F1E3] to-[#EBE4D3] border-t border-b border-border/30 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/7002678/pexels-photo-7002678.jpeg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Featured Poetry
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A curated selection of timeless verses that capture the essence of
              human emotion and experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-background to-secondary/30 rounded-xl p-8 hover:shadow-lg transition-all duration-300 border border-border group animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Untitled {i}
                  </h3>
                  <Quote className="w-5 h-5 text-primary/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  In the silence of moonlight, where shadows dance with
                  dreams... A collection of emotions woven through timeless
                  verses that speak to the heart.
                </p>
                <Link
                  to="/poems"
                  className="text-primary font-semibold hover:text-primary/80 transition-colors inline-flex items-center gap-2"
                >
                  Read Full →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/poems"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300"
            >
              View All Poems
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 bg-gradient-to-b from-[#EBE4D3] to-[#E1D5C3] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/7002678/pexels-photo-7002678.jpeg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Collections
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore different facets of literary expression across multiple
              mediums.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Books",
                description: "Published collections",
                link: "/books",
                color: "from-primary/20 to-primary/10",
              },
              {
                icon: Music,
                title: "Audiobooks",
                description: "Listen to poetry",
                link: "/audiobooks",
                color: "from-accent/20 to-accent/10",
              },
              {
                icon: Image,
                title: "Gallery",
                description: "Visual collections",
                link: "/gallery",
                color: "from-secondary/40 to-secondary/20",
              },
              {
                icon: Feather,
                title: "Biography",
                description: "Life & legacy",
                link: "/biography",
                color: "from-primary/15 to-accent/15",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className={`group bg-gradient-to-br ${item.color} rounded-xl p-8 hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/30 flex flex-col`}
                >
                  <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm flex-grow">
                    {item.description}
                  </p>
                  <div className="text-primary font-semibold mt-4 group-hover:translate-x-2 transition-transform">
                    Explore →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Books Section */}
      <section className="py-20 bg-gradient-to-b from-[#E1D5C3] to-[#D9CCBA] border-y border-border/30 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/7002678/pexels-photo-7002678.jpeg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Latest Publications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the most recent collections, now available in print and
              digital formats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="bg-gradient-to-br from-primary/10 to-secondary/20 rounded-lg h-72 mb-4 flex items-center justify-center border border-border group-hover:border-primary/50 transition-all">
                  <BookOpen className="w-16 h-16 text-primary/40 group-hover:text-primary/60 transition-colors" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                  Book Title {i}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  A profound exploration of the human condition.
                </p>
                <button className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors">
                  Learn More →
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/books"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300"
            >
              Browse All Books
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Immerse Yourself in Poetry
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Experience the beauty and depth of timeless poetry. Subscribe for
            updates on new releases and exclusive content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-[#D9CCBA] to-[#CFB9AA] border-y border-border/30 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/7002678/pexels-photo-7002678.jpeg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "250+", label: "Poems Published" },
              { number: "12", label: "Books Released" },
              { number: "50K+", label: "Readers Worldwide" },
              { number: "25+", label: "Years of Writing" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-serif font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
