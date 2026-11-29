# youtube-transcript-mcp

[![smithery badge](https://smithery.ai/badge/youtube-transcript-mcp)](https://smithery.ai/server/youtube-transcript-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)

YouTube Transcript & Video Metadata MCP Server for Claude & Cursor. Extract clean transcripts, timestamps, and chapters. Built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**.

---

## ⚡ Quick Start

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "youtube-transcript-mcp": {
      "command": "npx",
      "args": ["-y", "youtube-transcript-mcp"]
    }
  }
}
```

### 2. Cursor IDE Setup
Navigate to **Cursor Settings** > **Features** > **MCP Servers** > **Add New MCP Server**:
- **Name**: `youtube-transcript-mcp`
- **Type**: `command`
- **Command**: `npx -y youtube-transcript-mcp`

---

## 🛠️ Available MCP Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `get_youtube_transcript` | Extract full timestamped transcript text from any YouTube video URL or ID. | `videoUrlOrId, lang` |
| `get_video_metadata` | Extract video title, author, duration, view count, and chapters. | `videoUrlOrId` |
| `search_transcript` | Search inside a video transcript for matching query keywords with timestamps. | `videoUrlOrId, query` |


---

## 🚀 Cloud Scaling & Enterprise Usage

Need automated cloud scheduling, bulk processing, or webhook integration?
Use the companion Apify Actor:
👉 **[youtube-transcript-mcp on Apify](https://apify.com/abzalp/youtube-transcript-extractor)**

---

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
