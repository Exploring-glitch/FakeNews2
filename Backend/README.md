# KnowIT Backend

This folder is reserved for the KnowIT API and server-side services.

The current frontend is a self-contained demo: authentication and check history are stored
locally in the browser, and no API calls are made yet. Backend work can be added here without
changing the top-level project layout.

## Planned responsibilities

- Fact-check endpoints for text, links, images, video, and audio
- Account authentication and session management
- Saved check history per user
- Source metadata and credibility signals

## Getting started

No backend runtime is configured yet. When you add one, document its install, run, and test
commands in this file. A typical structure could be:

```text
Backend/
├── src/
├── tests/
├── package.json        # or requirements.txt / pyproject.toml
└── README.md
```

Keep secrets in a local `.env` file — it is ignored by git.
