/**
 * Renders a JSON-LD structured-data block. The Metadata API has no field for
 * structured data, so per Next.js guidance we inject it as a script tag.
 * `<` is escaped to prevent breaking out of the script context.
 */
import type { ReactElement } from 'react';

export default function JsonLd({ data }: { data: unknown }): ReactElement {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
