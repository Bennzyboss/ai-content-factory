"use client";

import { useState, type ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g);
  return tokens.map((token, index) => {
    if ((token.startsWith("**") && token.endsWith("**")) || (token.startsWith("__") && token.endsWith("__"))) return <strong key={index}>{token.slice(2, -2)}</strong>;
    if ((token.startsWith("*") && token.endsWith("*")) || (token.startsWith("_") && token.endsWith("_"))) return <em key={index}>{token.slice(1, -1)}</em>;
    return token;
  });
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;
  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(<p key={"p-" + blocks.length}>{paragraph.map(renderInline).map((line, index) => <span key={index}>{index > 0 && <br />}{line}</span>)}</p>);
    paragraph = [];
  };
  const flushList = () => {
    if (!listType || !listItems.length) return;
    const items = listItems.map((item, index) => <li key={index}>{renderInline(item)}</li>);
    blocks.push(listType === "ul" ? <ul key={"ul-" + blocks.length}>{items}</ul> : <ol key={"ol-" + blocks.length}>{items}</ol>);
    listItems = [];
    listType = null;
  };
  for (const line of lines) {
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    const unordered = /^\s*[-*]\s+(.+)$/.exec(line);
    const ordered = /^\s*\d+[.)]\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph(); flushList();
      const children = renderInline(heading[2]);
      const key = "h-" + blocks.length;
      if (heading[1].length === 1) blocks.push(<h1 key={key}>{children}</h1>);
      else if (heading[1].length === 2) blocks.push(<h2 key={key}>{children}</h2>);
      else blocks.push(<h3 key={key}>{children}</h3>);
      continue;
    }
    const nextListType = unordered ? "ul" : ordered ? "ol" : null;
    if (nextListType) {
      flushParagraph();
      if (listType && listType !== nextListType) flushList();
      listType = nextListType;
      listItems.push((unordered ?? ordered)![1]);
      continue;
    }
    flushList();
    if (!line.trim()) flushParagraph(); else paragraph.push(line);
  }
  flushParagraph(); flushList();
  return <div className="space-y-4 text-sm leading-7 text-slate-300 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_strong]:font-bold [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2">{blocks}</div>;
}

export default function TextStudio() {
  const [contentType, setContentType] = useState("Blog Post");
  const [idea, setIdea] = useState("");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  async function generateContent() {
    if (!idea.trim()) { setError("Please describe your idea first."); return; }
    setIsGenerating(true); setError(""); setResult(""); setCopied(false);
    try {
      const response = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idea, contentType, tone, language }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Content generation failed.");
      if (typeof data.text !== "string" || !data.text.trim()) throw new Error("The AI returned an empty response.");
      setResult(data.text);
    } catch (generationError) {
      console.error("Generation error:", generationError);
      setError(generationError instanceof Error ? generationError.message : "Something went wrong. Please try again.");
    } finally { setIsGenerating(false); }
  }
  async function copyContent() {
    if (!result) return;
    try { await navigator.clipboard.writeText(result); setCopied(true); }
    catch { setError("Copying failed. Check your browser clipboard permissions."); }
  }
  function downloadContent() {
    if (!result) return;
    const url = URL.createObjectURL(new Blob([result], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "AI-Content.txt";
    document.body.appendChild(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function exportPDF() { if (result) window.print(); }
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-12">
      <a href="/" className="text-blue-400 hover:text-blue-300">← Back to Dashboard</a>
      <div className="mx-auto mt-10 max-w-4xl">
        <p className="text-sm font-semibold text-blue-400">AI CONTENT FACTORY</p>
        <h1 className="mt-3 text-4xl font-bold">Text Studio</h1>
        <p className="mt-3 text-slate-400">Turn your ideas into powerful content.</p>
        <div className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-slate-900 p-8">
          <div>
            <label htmlFor="content-type" className="mb-3 block font-semibold">What do you want to create?</label>
            <select id="content-type" value={contentType} onChange={(event) => setContentType(event.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white"><option>Blog Post</option><option>Social Media Post</option><option>Marketing Copy</option><option>Product Description</option><option>Website Content</option><option>Email</option></select>
          </div>
          <div>
            <label htmlFor="idea" className="mb-3 block font-semibold">Describe your idea</label>
            <textarea id="idea" value={idea} onChange={(event) => setIdea(event.target.value)} rows={6} placeholder="Tell AI what you want to create..." className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white placeholder-slate-500" />
          </div>
          <div>
            <label htmlFor="tone" className="mb-3 block font-semibold">Choose your tone</label>
            <select id="tone" value={tone} onChange={(event) => setTone(event.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white"><option>Professional</option><option>Friendly</option><option>Funny</option><option>Creative</option><option>Persuasive</option><option>Casual</option></select>
          </div>
          <div>
            <label htmlFor="language" className="mb-3 block font-semibold">Output Language</label>
            <select id="language" value={language} onChange={(event) => setLanguage(event.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950 p-4 text-white"><option>English</option><option>Norwegian</option><option>Albanian</option><option>German</option><option>Spanish</option><option>French</option><option>Italian</option><option>Swedish</option><option>Danish</option></select>
          </div>
          <button onClick={generateContent} disabled={isGenerating || !idea.trim()} className="w-full rounded-xl bg-blue-600 p-4 font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50">{isGenerating ? "Creating your content…" : "✨ Generate Content"}</button>
        </div>
        <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold">Your generated content</h2>
            <div className="flex flex-wrap gap-2 print:hidden">
              <button onClick={generateContent} disabled={isGenerating || !idea.trim()} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-40">↻ Regenerate</button>
              <button onClick={downloadContent} disabled={!result} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700 disabled:opacity-40">↓ Download TXT</button>
              <button onClick={exportPDF} disabled={!result} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700 disabled:opacity-40">↓ Export PDF</button>
              <button onClick={copyContent} disabled={!result} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold hover:bg-slate-700 disabled:opacity-40">{copied ? "✓ Copied!" : "Copy Content"}</button>
            </div>
          </div>
          {error && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-200 print:hidden">{error}</p>}
          {isGenerating && <p aria-live="polite" className="mt-5 text-sm text-slate-400">AI is creating your content…</p>}
          {result ? <div id="printable-content" className="mt-5"><MarkdownContent content={result} /></div> : !isGenerating && !error ? <p className="mt-3 text-slate-500">Your content will appear here.</p> : null}
        </section>
      </div>
    </main>
  );
}
