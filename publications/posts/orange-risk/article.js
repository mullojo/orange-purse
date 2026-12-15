window.publicationArticle = [
  {
    "id": "model",
    "title": "Model loss, theft, and recovery separately",
    "parts": [
      "A Bitcoin wallet can fail in two very different ways. You can lose the ability to spend your funds, or someone else can gain it. Recovery adds a third question. After an incident, can you restore access, detect the problem in time, or limit further loss?",
      "Orange Safety maps these events in a Bayesian network, a model that connects events and describes how the probability of one depends on another. A phone failure might matter little when a tested backup is available. A flood can ruin two devices in the same place. A single password vault can hold the secrets for two otherwise separate signers. Showing those dependencies makes the assumptions visible and gives researchers a place to add evidence.",
      [
        0,
        8
      ],
      "Try the threshold model below. In a *2-of-2* wallet, both keys are required to spend. A *2-of-3* wallet can tolerate one missing key, and stealing just one key is insufficient to spend. Raise the system-wide failure rate to see how a shared failure can erode the protection you would expect from independent keys.",
      [
        0,
        37
      ]
    ]
  },
  {
    "id": "comparison",
    "title": "Compare wallets by the failures they can survive",
    "parts": [
      "The BlueWallet exercise starts with three setups: a single iPhone, two iPhones, and an iPhone plus a Mac. It compares having no backup with versions that keep one or more encrypted backups. Two keys can reduce theft through independent key compromise, but requiring both keys can make recovery harder if a key disappears. Different device platforms change some of the assumptions while leaving shared accounts, locations, software distribution, and human decisions relevant.",
      "The full model adds common events such as physical co-theft, disasters, shared wiping, and rebuilding a wallet. The smaller interactive model below isolates the ordinary-condition paths. Switch from shared to independent backups and see how loss and theft can move in different directions under the same inputs.",
      [
        1,
        173
      ],
      "The study also shows what happens when an annual assumption is applied over several years. Treat the long-term figures as a sensitivity exercise. A household can change devices, habits, and recovery plans long before the end of the projection.",
      [
        1,
        198
      ]
    ]
  },
  {
    "id": "recovery",
    "title": "Make recovery usable and keep its ingredients separate",
    "parts": [
      "The Basic Orange Purse example uses one signing key and an encrypted vault. A passkey provides everyday access, and the model gives the owner a portable recovery route using the encrypted backup and a separate recovery passphrase. Keeping the backup file available, keeping the recovery passphrase available, and avoiding joint exposure are separate design decisions.",
      "The key distinction is what an exposed phrase can do. A wallet seed phrase can itself restore spending authority. In this recovery design, exposing the recovery passphrase also needs to be accompanied by obtaining the encrypted vault. That second condition can matter if the two are kept apart. If they are always stored or recovered together, the model should account for their shared exposure.",
      [
        6,
        15
      ],
      "Run a restore before depending on a backup. A phone upgrade is a practical rehearsal: can the owner open the wallet or restore the vault, check that the correct wallet came back, and still recover if the passkey is unavailable? A useful wallet can guide that check before the previous phone or browser profile is erased.",
      [
        3,
        64
      ],
      [
        5,
        19
      ]
    ]
  },
  {
    "id": "quantum",
    "title": "Put a quantum scenario beside everyday risks",
    "parts": [
      "The ten-year exercise breaks quantum theft into four conditions: sufficient capability exists, an adversary can use it, a particular target can be attacked successfully, and the wallet has a relevant vulnerability. The model multiplies these conditional probabilities. Changing one input shows how strongly the result depends on the assumptions for that path.",
      [
        7,
        28
      ],
      "The early and late cases are hypothetical. They help compare the work that can reduce public-key exposure today with longer-term post-quantum migration. The familiar risks in the same conversation include missing backups, signing deception, and inaccessible devices. They give the wallet team concrete failure cases to design and test now."
    ]
  },
  {
    "id": "research",
    "title": "Make the model testable and record what changed",
    "parts": [
      "A useful public model has editable assumptions, a description of where they came from, and tests with expected results. Separate observed incidents from hypothetical scenarios. Track how a changed assumption affects the results before comparing architectures. Reproducible recovery drills and carefully documented incident reports can improve the inputs over time.",
      "The proposed open-source structure separates inference, data, wallet models, and the playground. That lets a contributor work on one component, such as a recovery scenario or a better uncertainty estimate, and rerun the same comparisons.",
      [
        0,
        111
      ],
      "The conversation closes with an experiment in recording research work as Human and Robot Value Blocks. The project uses short, past-tense entries and frame codes such as BTC or OP to describe what was done and where it fits. Human participation and estimated AI-assisted time savings are tracked as separate entries. That keeps the research journal readable as the model evolves."
    ]
  }
];
