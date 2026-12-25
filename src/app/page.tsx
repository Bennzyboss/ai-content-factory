
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r border-white/10 bg-slate-900 p-6 md:block">
          <h1 className="text-2xl font-bold tracking-tight">
            AI <span className="text-blue-400">Factory.</span>
          </h1>

          <p className="mt-2 text-xs text-slate-500">
            CREATE WITHOUT LIMITS
          </p>

          <nav className="mt-12 space-y-3 text-sm">
            <div className="rounded-xl bg-blue-600 p-3 font-medium">
              ◈ Dashboard
            </div>
            <div className="p-3 text-slate-400">✍️ Text Studio</div>
            <div className="p-3 text-slate-400">🎨 Image Studio</div>
            <div className="p-3 text-slate-400">🎬 Video Studio</div>
            <div className="p-3 text-slate-400">🎵 Music Studio</div>
            <div className="p-3 text-slate-400">📱 Social Studio</div>
            <div className="p-3 text-slate-400">📁 My Creations</div>
          </nav>
        </aside>

        <section className="flex-1 p-6 md:p-10">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">
                YOUR CREATIVE WORKSPACE
              </p>
              <h2 className="mt-2 text-3xl font-bold">
                Welcome to your Factory.
              </h2>
              <p className="mt-2 text-slate-400">
                Everything you need to create amazing content.
              </p>
            </div>

            <div className="rounded-full border border-white/10 px-4 py-2 text-sm">
              👤 My Account
            </div>
          </header>

          <div className="mt-12 rounded-3xl border border-blue-400/20 bg-gradient-to-r from-blue-900/50 to-purple-900/30 p-8">
            <p className="text-sm font-semibold text-blue-300">
              YOUR CREATIVE ENGINE
            </p>
            <h3 className="mt-4 text-3xl font-bold">
              Imagine it. Create it.
            </h3>
            <p className="mt-3 max-w-xl text-slate-300">
              Turn your ideas into professional content using
              the power of artificial intelligence.
            </p>
            <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500">
              Start Creating →
            </button>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold">Creative Studios</h3>
            <p className="mt-2 text-sm text-slate-400">
              Choose what you want to create today.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["✍️", "Text Studio", "Create articles, blogs and copy."],
                ["🎨", "Image Studio", "Generate stunning AI images."],
                ["🎬", "Video Studio", "Create engaging video content."],
                ["🎵", "Music Studio", "Create original music and sounds."],
                ["📱", "Social Studio", "Create content for social media."],
                ["📁", "My Creations", "Manage all your projects."],
              ].map(([icon, title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:border-blue-400/50"
                >
                  <div className="text-3xl">{icon}</div>
                  <h4 className="mt-5 text-lg font-bold">{title}</h4>
                  <p className="mt-2 text-sm text-slate-400">
                    {description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-blue-400">
                    Explore studio →
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
