"use client";

import { CopyButton } from "./copy-button";

interface JsonViewerProps {
  data: Record<string, unknown>;
  title?: string;
}

export function JsonViewer({ data, title }: JsonViewerProps) {
  const jsonString = JSON.stringify(data, null, 2);

  return (
    <div className="relative">
      {title && (
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold">{title}</h4>
          <CopyButton text={jsonString} />
        </div>
      )}
      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono">
        <code>{jsonString}</code>
      </pre>
    </div>
  );
}
