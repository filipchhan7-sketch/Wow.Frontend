interface JsonLdProps {
  data: Record<string, unknown>;
}

// Structured data (schema.org). "<" is escaped so the JSON can never close the script tag.
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
