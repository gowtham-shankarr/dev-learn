"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { LivePreview } from "@/components/learning/live-preview";
import { SandpackPlayground } from "@/components/learning/sandpack-playground";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PlaygroundPage() {
  const [mode, setMode] = useState("html");

  return (
    <div className="min-h-svh bg-background">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 pb-8 pt-[4.5rem]">
        <h1 className="text-3xl font-bold tracking-tight">Code Playground</h1>
        <p className="mt-2 text-muted-foreground">
          Experiment freely with HTML, CSS, JavaScript, React, Angular, and TypeScript.
        </p>

        <Tabs value={mode} onValueChange={setMode} className="mt-8">
          <TabsList>
            <TabsTrigger value="html">HTML/CSS/JS</TabsTrigger>
            <TabsTrigger value="react">React</TabsTrigger>
            <TabsTrigger value="angular">Angular</TabsTrigger>
            <TabsTrigger value="typescript">TypeScript</TabsTrigger>
          </TabsList>

          <TabsContent value="html" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>HTML / CSS / JavaScript Sandbox</CardTitle>
                <CardDescription>Edit code and see live preview instantly.</CardDescription>
              </CardHeader>
              <CardContent>
                <LivePreview
                  defaultHtml={'<h1>Hello Playground!</h1>\n<p>Edit me and click Run.</p>'}
                  defaultCss={"body { font-family: system-ui; padding: 2rem; background: #f8fafc; }\nh1 { color: #3b82f6; }"}
                  defaultJs={"console.log('Playground ready!');"}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="react" className="mt-6">
            <SandpackPlayground
              template="react"
              files={{
                "/App.js": `import { useState } from "react";\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: "2rem", fontFamily: "system-ui" }}>\n      <h1>React Playground</h1>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}`,
              }}
            />
          </TabsContent>

          <TabsContent value="angular" className="mt-6">
            <SandpackPlayground
              template="angular"
              files={{
                "/src/app.component.ts": `import { Component } from "@angular/core";\n\n@Component({\n  selector: "app-root",\n  template: \`\n    <div style="padding: 2rem; font-family: system-ui">\n      <h1>Angular Playground</h1>\n      <p>Count: {{ count }}</p>\n      <button (click)="count = count + 1">Increment</button>\n    </div>\n  \`,\n})\nexport class AppComponent {\n  count = 0;\n}`,
              }}
            />
          </TabsContent>

          <TabsContent value="typescript" className="mt-6">
            <SandpackPlayground
              template="vanilla-ts"
              files={{
                "/index.ts": `interface User {\n  name: string;\n  age: number;\n}\n\nconst user: User = { name: "Developer", age: 25 };\nconsole.log(\`Hello, \${user.name}!\`);\n\nconst nums: number[] = [1, 2, 3, 4, 5];\nconsole.log("Doubled:", nums.map(n => n * 2));`,
              }}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
