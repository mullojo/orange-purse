window.publicationSocial = {
  slug: 'quantum-readiness-updates',
  theme: 'readiness',
  cards: [
    {
      topic: 'Quantum readiness · December 2026',
      title: ['The upgrade is', 'already underway.'],
      detail: 'Some internet connections already use post-quantum tools. Bitcoin researchers and wallet teams are testing what can come next.',
      diagram: { type: 'pathway', items: [], icons: ['Globe', 'FlaskConical', 'Bitcoin'] }
    },
    {
      topic: 'What a deployment figure measures',
      title: ['Read the number.', 'Check what it covers.'],
      detail: 'Cloudflare’s December figure describes connections to its network. It measures how those connections establish a secret.',
      diagram: {
        type: 'tiles', icons: ['Globe', 'BadgeCheck'],
        items: [['73% of connections', 'Browser-generated connections to Cloudflare.'], ['A separate step', 'Certificates still had their own upgrade path.']]
      }
    },
    {
      topic: 'Bitcoin’s path to new signatures',
      title: ['Draft. Review.', 'Then decide.'],
      detail: 'Nine Bitcoin developers announced a plan to draft post-quantum proposals. The wider community can review and test the work.',
      diagram: {
        type: 'rows', icons: ['Signature', 'CodeXml', 'Layers'],
        items: [['Signatures', 'Choose a way to authorize spending.'], ['Bitcoin Script', 'Specify how Bitcoin checks the signature.'], ['Output types', 'Define how funds can use the new rules.']]
      }
    },
    {
      topic: 'Funding open-source security',
      title: ['Make the work', 'easy to evaluate.'],
      detail: 'A funding pitch is easier to assess when it names the software, public tests, and security reviews the grant would support.',
      diagram: {
        type: 'rows', icons: ['CodeXml', 'FlaskConical', 'ShieldCheck'],
        items: [['Build', 'Publish a tool other teams can use.'], ['Test', 'Share results that others can reproduce.'], ['Review', 'Budget for independent scrutiny.']]
      }
    },
    {
      topic: 'The live Orange Purse Playground',
      title: ['Try post-quantum', 'tools for yourself.'],
      detail: 'Nine browser experiments make the tools tangible. Compare signatures, exchange a secret, or prove that a record belongs.',
      diagram: {
        type: 'sequence', icons: ['Signature', 'Handshake', 'GitBranch'],
        items: [['Sign', 'Compare signature sizes'], ['Agree', 'Establish a shared secret'], ['Prove', 'Reveal one record']]
      }
    }
  ]
};
