window.publicationSocial = {
  "slug": "graphql-satellite-privacy-design",
  "cards": [
    {
      "topic": "Minimum disclosure",
      "title": [
        "Share only",
        "what’s needed."
      ],
      "detail": "A profile card needs a name and avatar. Keep encrypted or unrelated fields behind separate, authorized requests.",
      "art": "filter"
    },
    {
      "topic": "Storage design",
      "title": [
        "Fetch less.",
        "Reveal less."
      ],
      "detail": "Store frequently read summaries apart from private or large objects. Authorize a field before fetching it.",
      "art": "layers"
    },
    {
      "topic": "Orange Grid receipts",
      "title": [
        "Summaries first.",
        "Proofs on demand."
      ],
      "detail": "Show lightweight payment history, then load the signed receipt and verification evidence when someone opens it.",
      "art": "grid"
    }
  ]
};
