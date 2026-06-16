# Claude Image Gen MCP

An MCP (Model Context Protocol) server for Claude Code that lets Claude generate images via OpenAI's `gpt-image-2` model and save them directly to your local filesystem.

## What it does

Adds a `generate_image` tool to Claude Code. You can ask Claude to generate an image and it will save it to a path you specify — great for generating assets, mockups, or test images inline during development.

## Requirements

- [Node.js](https://nodejs.org/) v18+
- An [OpenAI API key](https://platform.openai.com/api-keys) with access to `gpt-image-2`
- [Claude Code](https://claude.ai/code) CLI

## Setup

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/claude-image-gen-mcp.git
cd claude-image-gen-mcp
npm install
```

### 2. Add the MCP to your Claude Code project

Inside your project, create or edit `.claude/settings.local.json`:

```json
{
  "mcpServers": {
    "image-gen": {
      "command": "node",
      "args": ["/absolute/path/to/claude-image-gen-mcp/server.js"],
      "env": {
        "OPENAI_API_KEY": "YOUR_OPENAI_API_KEY_HERE"
      }
    }
  }
}
```

Replace `/absolute/path/to/claude-image-gen-mcp/server.js` with the actual path where you cloned this repo, and `YOUR_OPENAI_API_KEY_HERE` with your real OpenAI API key.

> **Note:** Keep `.claude/settings.local.json` out of version control — it contains your API key. Add it to `.gitignore`.

### 3. Restart Claude Code

Restart the Claude Code CLI or reload the window so it picks up the new MCP server.

## Usage

Once set up, you can ask Claude things like:

> "Generate a small icon of a forest animal and save it to `assets/icon.png`"

Claude will call the `generate_image` tool and save the file for you.

## Tool parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `prompt` | string | — | Description of the image to generate |
| `output_path` | string | — | File path to save the image (absolute or relative to cwd) |
| `size` | enum | `1024x1024` | `1024x1024`, `1536x1024`, `1024x1536`, or `auto` |
| `quality` | enum | `medium` | `low`, `medium`, `high`, or `auto` |
| `output_format` | enum | `png` | `png`, `jpeg`, or `webp` |

## Cost

Image generation uses OpenAI's `gpt-image-2` model and is billed to your OpenAI account. Check [OpenAI's pricing page](https://openai.com/api/pricing) for current rates.
