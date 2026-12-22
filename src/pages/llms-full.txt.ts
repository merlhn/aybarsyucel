import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../data/llms';
export const GET: APIRoute = ({ site }) => new Response(llmsFullTxt((site ?? new URL('http://localhost')).toString()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
