"use client";

import { useEffect, useState } from "react";
import { StickyNote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLessonNote, notifyProgressUpdate, setLessonNote } from "@/lib/progress";

export function LessonNotes({ lessonId }: { lessonId: string }) {
  const [note, setNote] = useState("");

  useEffect(() => {
    setNote(getLessonNote(lessonId));
  }, [lessonId]);

  function handleBlur() {
    setLessonNote(lessonId, note);
    notifyProgressUpdate();
  }

  return (
    <Card className="mt-8">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <StickyNote className="h-5 w-5" /> Your notes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onBlur={handleBlur}
          placeholder="Jot down key takeaways, questions, or code snippets to revisit..."
          className="min-h-28 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        />
        <p className="mt-2 text-xs text-muted-foreground">Saved locally in your browser.</p>
      </CardContent>
    </Card>
  );
}
