import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { z } from 'zod';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const server = new McpServer({
  name: 'openai-image-gen',
  version: '1.0.0',
});

server.tool(
  'generate_image',
  'Generate an image using OpenAI gpt-image-2 and save it to a file',
  {
    prompt: z.string().describe('Detailed description of the image to generate'),
    output_path: z.string().describe('File path to save the image (e.g. "assets/hero.png")'),
    size: z.enum(['1024x1024', '1536x1024', '1024x1536', 'auto']).optional().default('1024x1024').describe('Image dimensions'),
    quality: z.enum(['low', 'medium', 'high', 'auto']).optional().default('medium').describe('Image quality'),
    output_format: z.enum(['png', 'jpeg', 'webp']).optional().default('png').describe('Output file format'),
  },
  async ({ prompt, output_path, size, quality }) => {
    const response = await client.images.generate({
      model: 'gpt-image-2',
      size,
      quality,
      prompt,
      n: 1,
    });

    const b64 = response.data[0].b64_json;
    const buffer = Buffer.from(b64, 'base64');

    const absPath = path.isAbsolute(output_path)
      ? output_path
      : path.join(process.cwd(), output_path);

    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, buffer);

    return {
      content: [{
        type: 'text',
        text: `Image saved to ${absPath} (${buffer.length} bytes, model: gpt-image-2, size: ${size}, quality: ${quality})`,
      }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
