'use server';
import { config } from "dotenv";
config();

/**
 * @fileOverview A flow that summarizes blog insights.
 *
 * - summarizeBlogInsights - A function that summarizes the content of blog insights.
 * - SummarizeBlogInsightsInput - The input type for the summarizeBlogInsights function.
 * - SummarizeBlogInsightsOutput - The return type for the summarizeBlogInsightsOutput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeBlogInsightsInputSchema = z.object({
  blogContent: z.string().describe('The content of the blog insights to summarize.'),
});
export type SummarizeBlogInsightsInput = z.infer<typeof SummarizeBlogInsightsInputSchema>;

const SummarizeBlogInsightsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the blog insights.'),
});
export type SummarizeBlogInsightsOutput = z.infer<typeof SummarizeBlogInsightsOutputSchema>;

export async function summarizeBlogInsights(input: SummarizeBlogInsightsInput): Promise<SummarizeBlogInsightsOutput> {
  return summarizeBlogInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeBlogInsightsPrompt',
  input: {schema: SummarizeBlogInsightsInputSchema},
  output: {schema: SummarizeBlogInsightsOutputSchema},
  prompt: `Summarize the following blog content in a clear and concise manner:\n\n{{{blogContent}}}`, 
});

const summarizeBlogInsightsFlow = ai.defineFlow(
  {
    name: 'summarizeBlogInsightsFlow',
    inputSchema: SummarizeBlogInsightsInputSchema,
    outputSchema: SummarizeBlogInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
