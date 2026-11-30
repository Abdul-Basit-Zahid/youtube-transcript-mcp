# youtube-transcript-mcp

[![smithery badge](https://smithery.ai/badge/youtube-transcript-mcp)](https://smithery.ai/server/youtube-transcript-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)
[![Live Visitors](https://komarev.com/ghpvc/?username=Abdul-Basit-Zahid-youtube-transcript-mcp&label=Live+Visitors&color=0e75b6&style=flat)](https://github.com/Abdul-Basit-Zahid/youtube-transcript-mcp)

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


---

## 🌐 The Abdul-Basit Flagship MCP Fleet

Explore the full suite of high-performance Model Context Protocol (MCP) servers built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**:

| Server | Category | Description | Run with NPX |
|---|---|---|---|
| [**meta-ad-library-mcp**](https://github.com/Abdul-Basit-Zahid/meta-ad-library-mcp) | Ad Intelligence | Spy on competitor Facebook & Instagram ads, extract winning hooks & creatives. | `npx -y meta-ad-library-mcp` |
| [**tiktok-shop-products-mcp**](https://github.com/Abdul-Basit-Zahid/tiktok-shop-products-mcp) | E-commerce & Dropshipping | Track viral TikTok Shop products, bestseller sales volume, and real-time pricing. | `npx -y tiktok-shop-products-mcp` |
| [**youtube-transcript-mcp**](https://github.com/Abdul-Basit-Zahid/youtube-transcript-mcp) | Content & AI Notes | Extract instant video transcripts, chapter markers, and timestamps for RAG pipelines. | `npx -y youtube-transcript-mcp` |
| [**google-ads-transparency-mcp**](https://github.com/Abdul-Basit-Zahid/google-ads-transparency-mcp) | Search Ad Intelligence | Inspect live Google Search, Display, and YouTube ads for any competitor domain. | `npx -y google-ads-transparency-mcp` |
| [**company-ats-jobs-mcp**](https://github.com/Abdul-Basit-Zahid/company-ats-jobs-mcp) | HR & Talent Sourcing | Scrape open job listings and salary ranges from Greenhouse, Lever, and Ashby. | `npx -y company-ats-jobs-mcp` |
| [**shopify-store-catalog-mcp**](https://github.com/Abdul-Basit-Zahid/shopify-store-catalog-mcp) | E-commerce Intelligence | Extract product catalogs, variant pricing, and new product drops from any Shopify store. | `npx -y shopify-store-catalog-mcp` |
| [**reddit-buyer-intent-mcp**](https://github.com/Abdul-Basit-Zahid/reddit-buyer-intent-mcp) | Lead Generation | Detect purchase intent, tool recommendations, and pain points across Reddit. | `npx -y reddit-buyer-intent-mcp` |
| [**website-contact-social-mcp**](https://github.com/Abdul-Basit-Zahid/website-contact-social-mcp) | B2B Lead Enrichment | Extract verified emails, telephone numbers, and social media handles from any domain. | `npx -y website-contact-social-mcp` |
| [**ebay-sold-listings-mcp**](https://github.com/Abdul-Basit-Zahid/ebay-sold-listings-mcp) | Price Intelligence | Analyze completed eBay sales, fair market valuation, and reselling liquidity. | `npx -y ebay-sold-listings-mcp` |
| [**website-tech-stack-detector-mcp**](https://github.com/Abdul-Basit-Zahid/website-tech-stack-detector-mcp) | Sales Intelligence | Identify CMS, frontend frameworks, e-commerce engines, and analytics widgets. | `npx -y website-tech-stack-detector-mcp` |

---


## 💎 Pro License & High-Frequency Agency Usage

Need unlimited queries, priority concurrency, and dedicated agency throughput?
- **Price:** $19.00 / month
- **Get Instant License Key:** [**Subscribe via Paddle Secure Checkout**](https://abzmnabi.com/checkout?price=pri_01m8n28whmppdsdy0j19gpcqqt)

To activate your Pro key in **Claude Desktop**, add `MCP_PRO_KEY` to your environment:

```json
{
  "mcpServers": {
    "youtube-transcript-mcp": {
      "command": "npx",
      "args": ["-y", "youtube-transcript-mcp"],
      "env": {
        "MCP_PRO_KEY": "your_paddle_license_key_here"
      }
    }
  }
}
```

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
