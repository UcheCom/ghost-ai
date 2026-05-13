import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/dist/themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Secure AI writing workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-base text-copy-primary">
        <ClerkProvider
          appearance={{
            baseTheme: dark,
            variables: {
              colorBackground: "#05060d",
              colorCard: "#0c101c",
              colorInputBackground: "#141923",
              colorInputText: "#eef0fa",
              colorText: "#eef0fa",
              colorTextSecondary: "#9aa0b4",
              colorTextPlaceholder: "#73788f",
              colorPrimary: "#2ce3ff",
              colorDanger: "#ff4d4f",
              colorSuccess: "#34d399",
              colorWarning: "#fbbf24",
              colorBorder: "#202633",
              colorInputBorder: "#202633",
              colorShimmer: "#3a3a42",
              colorNeutral: "#565e7d",
              fontFamily: "var(--font-geist-sans)",
              borderRadius: "1.5rem",
              spacingUnit: "1rem",
            },
            elements: {
              rootBox: "bg-base",
              card: "bg-surface border border-default shadow-2xl",
              headerTitle: "text-4xl font-bold text-copy-primary",
              headerSubtitle: "text-copy-secondary",
              formButtonPrimary: "bg-brand hover:bg-brand/90 text-base font-semibold py-2.5",
              formFieldInput: "bg-surface border-border text-copy-primary placeholder:text-copy-muted",
              formFieldLabel: "text-copy-primary font-semibold",
              formFieldWarningIcon: "text-state-warning",
              dividerLine: "bg-border-default",
              dividerText: "text-copy-muted",
              identityPreviewText: "text-copy-secondary",
              identityPreviewEditButton: "text-brand hover:text-brand/80",
              footerActionLink: "text-brand hover:text-brand/80",
              footerPagesLink: "text-copy-muted hover:text-copy-secondary",
              socialButtonsBlockButton: "border-border bg-surface hover:bg-subtle text-copy-primary",
              socialButtonsBlockButtonText: "font-semibold",
              socialButtonsBlockButtonArrow: "text-brand",
              profileSectionTitle: "text-copy-primary font-semibold",
              profileSection: "bg-surface border-border rounded-2xl",
              badge: "bg-subtle text-copy-secondary",
              tagInputContainer: "bg-surface border-border rounded-xl",
              tagInputField: "text-copy-primary",
              tag: "bg-subtle text-copy-primary border-0",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
