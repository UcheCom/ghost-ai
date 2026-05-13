"use client";

import { useState } from "react";
import { EditorNavbar } from "./editor-navbar";
import { ProjectSidebar } from "./project-sidebar";

export function EditorView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />
      <ProjectSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="pt-12">
        <div className="min-h-[calc(100vh-3rem)] px-4 py-6 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-default bg-surface p-6 shadow-sm">
            <h1 className="text-3xl font-semibold text-foreground">Editor Workspace</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-secondary-foreground">
              This is your protected editor canvas. Use the sidebar to manage projects and the profile menu to open Clerk settings or sign out.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
