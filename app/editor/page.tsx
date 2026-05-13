import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { EditorView } from "@/components/editor/editor-view";

export default function EditorPage() {
  const { userId } = auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return <EditorView />;
}
