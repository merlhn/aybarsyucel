import type { APIRoute } from 'astro';
import { llmsTxt } from '../data/llms';
export const GET: APIRoute = ({ site }) => new Response(llmsTxt((site ?? new URL('http://localhost')).toString()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
