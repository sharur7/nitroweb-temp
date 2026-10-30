import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "NitroStack Code Mode" },
  alternates: { canonical: "https://nitrostack.ai/code-mode/presentation" },
};

export default function CodeModePresentationPage() {
  return (
    <iframe
      src="/code-mode-presentation/index.html"
      title="NitroStack Code Mode walkthrough"
      className="fixed inset-0 z-50 h-screen w-screen border-0 bg-white"
    />
  );
}
