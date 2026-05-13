import { SignIn } from "@clerk/nextjs";

const signInPath = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ?? "/sign-in";
const signUpPath = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL ?? "/sign-up";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#05060d] text-copy-primary flex items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-default bg-surface/90 shadow-2xl backdrop-blur-xl lg:grid-cols-[1.35fr_1fr]">
        {/* Left Panel - Branding */}
        <section className="hidden flex-col justify-between bg-surface/95 p-10 lg:flex">
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-brand" />
              <span className="text-base font-semibold text-copy-primary">Ghost AI</span>
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-5xl font-bold leading-tight text-copy-primary">
                Design systems at the speed of thought.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-copy-secondary">
                Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time.
              </p>
            </div>

            <div className="space-y-5 pt-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-copy-primary">AI Architecture Generation</h3>
                  <p className="mt-1 text-sm text-copy-secondary">Describe your system, AI maps it to nodes and edges on a live canvas.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-copy-primary">Real-time Collaboration</h3>
                  <p className="mt-1 text-sm text-copy-secondary">Live cursors, presence indicators, and shared node editing across your team.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-copy-primary">Instant Spec Generation</h3>
                  <p className="mt-1 text-sm text-copy-secondary">Export a complete Markdown technical spec directly from the canvas graph.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-copy-faint">
            © 2026 Ghost AI. All rights reserved.
          </p>
        </section>

        {/* Right Panel - Auth Form */}
        <section className="flex flex-col items-center justify-center bg-base/90 p-8 sm:p-12">
          <div className="w-full max-w-sm">
            <SignIn path={signInPath} routing="path" signUpUrl={signUpPath} />
          </div>
        </section>
      </div>
    </div>
  );
}
