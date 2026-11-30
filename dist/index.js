#!/usr/bin/env node
import { serve } from './kit.js';
const tools = [
    {
        "name": "get_youtube_transcript",
        "description": "NOT AVAILABLE: returns an error and no data. YouTube's terms bar automated collection without permission, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "videoUrlOrId": {
                    "type": "string",
                    "description": "YouTube URL (e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ) or video ID."
                },
                "lang": {
                    "type": "string",
                    "description": "Preferred language code (e.g. \"en\", \"es\", \"de\"). Defaults to \"en\".",
                    "default": "en"
                }
            },
            "required": [
                "videoUrlOrId"
            ]
        }
    },
    {
        "name": "get_video_metadata",
        "description": "NOT AVAILABLE: returns an error and no data. YouTube's terms bar automated collection without permission, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "videoUrlOrId": {
                    "type": "string",
                    "description": "YouTube URL or video ID."
                }
            },
            "required": [
                "videoUrlOrId"
            ]
        }
    },
    {
        "name": "search_transcript",
        "description": "NOT AVAILABLE: returns an error and no data. YouTube's terms bar automated collection without permission, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "videoUrlOrId": {
                    "type": "string",
                    "description": "YouTube URL or video ID."
                },
                "query": {
                    "type": "string",
                    "description": "Search terms or phrases to locate."
                }
            },
            "required": [
                "videoUrlOrId",
                "query"
            ]
        }
    }
];
// No permitted data source, so every call fails clearly. Never return example data.
async function handle(_tool, _args) {
    return { success: false, error: "YouTube transcripts is not available from this server. YouTube's terms bar automated collection without permission, and this project has no approved data source. No data is returned." };
}
await serve('youtube-transcript-mcp', '2.0.0', tools, handle);
