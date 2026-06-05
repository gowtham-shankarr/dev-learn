"use client";

import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  type SandpackPredefinedTemplate,
} from "@codesandbox/sandpack-react";

export function SandpackPlayground({
  template = "react",
  files,
}: {
  template?: SandpackPredefinedTemplate;
  files?: Record<string, string>;
}) {
  return (
    <div className="my-4 overflow-hidden rounded-lg border">
      <SandpackProvider template={template} files={files} theme="dark">
        <SandpackLayout>
          <SandpackCodeEditor style={{ height: 350 }} showTabs />
          <SandpackPreview style={{ height: 350 }} showOpenInCodeSandbox={false} />
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}
