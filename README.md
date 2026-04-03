# Jake's Plugin Dashboard

A custom light-mode Claude Code Plugin Dashboard built by [Jake Harrop](https://github.com/harropjacob10-source).

Clean, easy-on-the-eyes redesign of the Claude Code Skills/Plugin dashboard — light mode by default with an indigo accent colour scheme.

## Features

- Browse all installed Claude Code skills and plugins
- Filter by source (Personal, Project, Plugin)
- Search and sort skills
- View skill detail — metadata, instructions, resources
- Light mode by default

## Quick Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v16+
- [Claude Code](https://claude.ai/code) installed

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/harropjacob10-source/my-plugin-dashboard.git
cd my-plugin-dashboard

# 2. Install dependencies
npm install

# 3. Start the Claude Code plugin server (in one terminal)
npx claude-code-templates@latest --plugins

# 4. Start this dashboard (in a second terminal)
npm start

# 5. Open your browser
open http://localhost:4445
```

## Built by

**Jake Harrop** — [github.com/harropjacob10-source](https://github.com/harropjacob10-source)
