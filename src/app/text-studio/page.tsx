
export default function TextStudio() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-12">

      <a href="/" className="text-blue-400 hover:text-blue-300">
        ← Back to Dashboard
      </a>

      <div className="mx-auto mt-10 max-w-4xl">

        <p className="text-sm font-semibold text-blue-400">
          AI CONTENT FACTORY
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Text Studio
        </h1>

        <p className="mt-3 text-slate-400">
          Turn your ideas into powerful content.
        </p>

        <div className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-slate-900 p-8">

          <div>
            <label className="mb-3 block font-semibold">
              What do you want to create?
            </label>

            <select className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white">
              <option>Blog Post</option>
              <option>Social Media Post</option>
              <option>Marketing Copy</option>
              <option>Product Description</option>
              <option>Website Content</option>
              <option>Email</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Describe your idea
            </label>

            <textarea
              rows={6}
              placeholder="Tell AI what you want to create..."
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white placeholder-slate-500"
            />
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Choose your tone
            </label>

            <select className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white">
              <option>Professional</option>
              <option>Friendly</option>
              <option>Funny</option>
              <option>Creative</option>
              <option>Persuasive</option>
              <option>Casual</option>
            </select>
          </div>

          
<div>
  <label className="mb-3 block font-semibold">
    Output Language
  </label>

  <select
    defaultValue="English"
    className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white"
  >
    <option>English</option>
    <option>Norwegian</option>
    <option>Albanian</option>
    <option>German</option>
    <option>Spanish</option>
    <option>French</option>
    <option>Italian</option>
    <option>Swedish</option>
    <option>Danish</option>
  </select>
</div>
<button
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-blue-600 p-4 font-bold opacity-70"
          >
            ✨ AI Generation – Coming Soon
          </button>

        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-8">
          <h2 className="text-xl font-bold">
            Your generated content
          </h2>

          <p className="mt-3 text-slate-500">
            Your AI-generated content will appear here.
          </p>
        </div>

      </div>
    </main>
  );
}
