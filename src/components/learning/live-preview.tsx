"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { StarterCode } from "@/lib/types";

export function LivePreview({
  html: initialHtml = "",
  css: initialCss = "",
  js: initialJs = "",
  defaultHtml,
  defaultCss,
  defaultJs,
}: StarterCode & {
  defaultHtml?: string;
  defaultCss?: string;
  defaultJs?: string;
}) {
  const startHtml = defaultHtml ?? initialHtml;
  const startCss = defaultCss ?? initialCss;
  const startJs = defaultJs ?? initialJs;

  const [html, setHtml] = useState(startHtml);
  const [css, setCss] = useState(startCss);
  const [js, setJs] = useState(startJs);
  const [key, setKey] = useState(0);

  const srcdoc = `<!DOCTYPE html>
<html>
<head>
<style>${css}</style>
</head>
<body>
${html}
<script>${js}<\/script>
</body>
</html>`;

  function run() {
    setKey((k) => k + 1);
  }

  function reset() {
    setHtml(startHtml);
    setCss(startCss);
    setJs(startJs);
    setKey((k) => k + 1);
  }

  return (
    <div className="my-4 overflow-hidden rounded-lg border border-border bg-card">
      <Tabs defaultValue="html" className="w-full">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-2">
          <TabsList className="h-10 bg-transparent">
            <TabsTrigger value="html">HTML</TabsTrigger>
            <TabsTrigger value="css">CSS</TabsTrigger>
            <TabsTrigger value="js">JavaScript</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="default" size="sm" onClick={run}>
              <Play className="h-4 w-4" /> Run
            </Button>
          </div>
        </div>
        <TabsContent value="html" className="m-0">
          <textarea
            className="min-h-[200px] w-full resize-y border-0 bg-background p-4 font-mono text-sm text-foreground focus:outline-none"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            spellCheck={false}
          />
        </TabsContent>
        <TabsContent value="css" className="m-0">
          <textarea
            className="min-h-[200px] w-full resize-y border-0 bg-background p-4 font-mono text-sm text-foreground focus:outline-none"
            value={css}
            onChange={(e) => setCss(e.target.value)}
            spellCheck={false}
          />
        </TabsContent>
        <TabsContent value="js" className="m-0">
          <textarea
            className="min-h-[200px] w-full resize-y border-0 bg-background p-4 font-mono text-sm text-foreground focus:outline-none"
            value={js}
            onChange={(e) => setJs(e.target.value)}
            spellCheck={false}
          />
        </TabsContent>
        <TabsContent value="preview" className="m-0">
          <iframe
            key={key}
            title="Live preview"
            sandbox="allow-scripts"
            srcDoc={srcdoc}
            className="h-[300px] w-full bg-white"
          />
        </TabsContent>
      </Tabs>
      <div className="border-t border-border">
        <iframe
          key={`inline-${key}`}
          title="Live preview inline"
          sandbox="allow-scripts"
          srcDoc={srcdoc}
          className="h-[250px] w-full bg-white"
        />
      </div>
    </div>
  );
}
