"use client";

import { useServerInsertedHTML } from "next/navigation";

export function PageSchema({ json }: { json: string }) {
  useServerInsertedHTML(() => (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  ));
  return null;
}
