'use server';

/**
 * @fileOverview A chatbot AI agent for providing instant assistance to website visitors.
 *
 * - aiChatbotAssistance - A function that handles the chatbot assistance process.
 * - AIChatbotAssistanceInput - The input type for the aiChatbotAssistance function.
 * - AIChatbotAssistanceOutput - The return type for the aiChatbotAssistance function.
 */

import 'dotenv/config';
import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {ReadableStream} from 'stream/web';


const AIChatbotAssistanceInputSchema = z.object({
  history: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.array(z.object({text: z.string()})),
    })
  ),
});
export type AIChatbotAssistanceInput = z.infer<typeof AIChatbotAssistanceInputSchema>;

export type AIChatbotAssistanceOutput = z.infer<typeof AIChatbotAssistanceOutputSchema>;
const AIChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
});

export async function aiChatbotAssistance(
  input: AIChatbotAssistanceInput
): Promise<ReadableStream<Uint8Array>> {
  const {history} = input;
  const {stream} = await ai.generateStream({
    prompt: `You are a chatbot designed to answer common questions about Nova Tech's services.

  Provide clear and concise answers.

  Here are the services offered by Nova Tech: Diagnostic, Maintenance, Développement, Cloud, IA, Support.`,
    history: history,
    model: 'googleai/gemini-1.5-flash-latest',
  });

  // Since we are streaming the response, we need to return a ReadableStream
  const readableStream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          controller.enqueue(encoder.encode(text));
        }
      }
      controller.close();
    },
  });

  return readableStream;
}
