import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default function Home() {
  const { userId } = auth();

  if (userId) {
    redirect("/editor");
  }

  return (
    <div className="min-h-screen bg-base text-copy-primary flex items-center justify-center px-4">
      <div className="max-w-4xl text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-2xl bg-brand" />
          <span className="text-2xl font-semibold text-copy-primary">Ghost AI</span>
        </div>

        <h1 className="text-6xl font-bold leading-tight text-copy-primary mb-6">
          Design systems at the speed of thought.
        </h1>

        <p className="max-w-2xl mx-auto text-lg leading-relaxed text-copy-secondary mb-12">
          Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time.
        </p>

        <div className="flex gap-4 justify-center">
          <a href="/sign-in" className="px-8 py-3 rounded-xl bg-brand hover:bg-brand/90 text-base font-semibold text-copy-primary transition">Sign In</a>
          <a href="/sign-up" className="px-8 py-3 rounded-xl border border-border bg-surface hover:bg-subtle text-base font-semibold text-copy-primary transition">Sign Up</a>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <div className="h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center mb-4">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-copy-primary mb-2">AI Architecture Generation</h3>
            <p className="text-sm text-copy-secondary">Describe your system, AI maps it to nodes and edges on a live canvas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
