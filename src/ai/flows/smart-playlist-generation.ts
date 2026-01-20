'use server';

/**
 * @fileOverview Smart playlist generation flow that creates a playlist based on a text prompt.
 *
 * - generateSmartPlaylist - A function that generates a smart playlist based on a text prompt.
 * - SmartPlaylistInput - The input type for the generateSmartPlaylist function.
 * - SmartPlaylistOutput - The return type for the generateSmartPlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartPlaylistInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired playlist.'),
});
export type SmartPlaylistInput = z.infer<typeof SmartPlaylistInputSchema>;

const SmartPlaylistOutputSchema = z.object({
  playlistDescription: z
    .string()
    .describe('A description of the generated playlist.'),
  songTitles: z.array(z.string()).describe('An array of song titles for the playlist.'),
});
export type SmartPlaylistOutput = z.infer<typeof SmartPlaylistOutputSchema>;

export async function generateSmartPlaylist(
  input: SmartPlaylistInput
): Promise<SmartPlaylistOutput> {
  return smartPlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartPlaylistPrompt',
  input: {schema: SmartPlaylistInputSchema},
  output: {schema: SmartPlaylistOutputSchema},
  prompt: `You are a smart playlist generator. The user will provide a prompt describing the type of playlist they want to create.

  Your job is to generate a playlist of songs based on that prompt. Generate a playlist description and a list of song titles that would fit the playlist. 

  The playlist should have at least 5 song titles.

  Prompt: {{{prompt}}}`,
});

const smartPlaylistFlow = ai.defineFlow(
  {
    name: 'smartPlaylistFlow',
    inputSchema: SmartPlaylistInputSchema,
    outputSchema: SmartPlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
