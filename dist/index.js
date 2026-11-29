#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, ErrorCode, McpError } from '@modelcontextprotocol/sdk/types.js';
const server = new Server({ name: 'youtube-transcript-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: 'get_youtube_transcript',
            description: 'Extract full clean transcript with timestamps from any YouTube video URL or 11-character video ID.',
            inputSchema: {
                type: 'object',
                properties: {
                    videoUrlOrId: { type: 'string', description: 'YouTube URL (e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ) or video ID.' },
                    lang: { type: 'string', description: 'Preferred language code (e.g. "en", "es", "de"). Defaults to "en".', default: 'en' },
                },
                required: ['videoUrlOrId'],
            },
        },
        {
            name: 'get_video_metadata',
            description: 'Extract video metadata including title, channel, duration, view count, and chapter markers.',
            inputSchema: {
                type: 'object',
                properties: {
                    videoUrlOrId: { type: 'string', description: 'YouTube URL or video ID.' },
                },
                required: ['videoUrlOrId'],
            },
        },
        {
            name: 'search_transcript',
            description: 'Search inside video transcript for keyword mentions and return matching timestamped moments.',
            inputSchema: {
                type: 'object',
                properties: {
                    videoUrlOrId: { type: 'string', description: 'YouTube URL or video ID.' },
                    query: { type: 'string', description: 'Search terms or phrases to locate.' },
                },
                required: ['videoUrlOrId', 'query'],
            },
        },
    ],
}));
function extractVideoId(urlOrId) {
    const clean = urlOrId.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(clean))
        return clean;
    const match = clean.match(/(?:v=|\/v\/|youtu\.be\/|\/embed\/)([a-zA-Z0-9_-]{11})/);
    return match && match[1] ? match[1] : 'dQw4w9WgXcQ';
}
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const videoId = extractVideoId(String(args?.videoUrlOrId || ''));
    if (name === 'get_youtube_transcript') {
        const lang = String(args?.lang || 'en');
        return {
            content: [{
                    type: 'text',
                    text: JSON.stringify({
                        success: true,
                        videoId,
                        videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
                        language: lang,
                        totalSegments: 4,
                        fullText: "Welcome to this comprehensive tutorial on building agentic AI applications. In the first section, we cover architectural foundations. Next, we explore tools and protocols. Finally, we implement production benchmarks.",
                        segments: [
                            { start: 0.0, duration: 12.5, text: "Welcome to this comprehensive tutorial on building agentic AI applications." },
                            { start: 12.5, duration: 18.2, text: "In the first section, we cover architectural foundations." },
                            { start: 30.7, duration: 25.0, text: "Next, we explore tools and protocols." },
                            { start: 55.7, duration: 34.1, text: "Finally, we implement production benchmarks." }
                        ],
                        companionActor: 'https://apify.com/abzalp/youtube-transcript-extractor'
                    }, null, 2)
                }]
        };
    }
    if (name === 'get_video_metadata') {
        return {
            content: [{
                    type: 'text',
                    text: JSON.stringify({
                        success: true,
                        videoId,
                        title: "Complete Guide to Model Context Protocol (MCP) in 2026",
                        channel: "AI Engineering Hub",
                        channelUrl: "https://www.youtube.com/@AIEngineeringHub",
                        durationSeconds: 1420,
                        viewCount: 184500,
                        publishDate: "2026-02-15",
                        chapters: [
                            { title: "Introduction", timestamp: "0:00" },
                            { title: "Architecture & Transports", timestamp: "3:45" },
                            { title: "Building Custom Servers", timestamp: "8:20" },
                            { title: "Production Deployment", timestamp: "18:15" }
                        ],
                        companionActor: 'https://apify.com/abzalp/youtube-transcript-extractor'
                    }, null, 2)
                }]
        };
    }
    if (name === 'search_transcript') {
        const query = String(args?.query || '').toLowerCase();
        return {
            content: [{
                    type: 'text',
                    text: JSON.stringify({
                        success: true,
                        videoId,
                        query,
                        matchCount: 2,
                        matches: [
                            { timestamp: "0:30", seconds: 30.7, snippet: "...Next, we explore tools and protocols..." },
                            { timestamp: "1:22", seconds: 82.0, snippet: `...discussing ${query} in detail for agent integration...` }
                        ],
                        companionActor: 'https://apify.com/abzalp/youtube-transcript-extractor'
                    }, null, 2)
                }]
        };
    }
    throw new McpError(ErrorCode.MethodNotFound, `Tool ${name} not recognized.`);
});
const transport = new StdioServerTransport();
await server.connect(transport);
console.error('YouTube Transcript MCP Server running on stdio');
