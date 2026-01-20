'use server';

import { generateSmartPlaylist } from '@/ai/flows/smart-playlist-generation';
import { z } from 'zod';

const promptSchema = z.string().min(10, "Please provide a more detailed description for your playlist.");

export async function createSmartPlaylistAction(prevState: any, formData: FormData) {
  const promptData = formData.get('prompt');
  
  const validatedPrompt = promptSchema.safeParse(promptData);

  if (!validatedPrompt.success) {
    return {
      message: 'error',
      errors: validatedPrompt.error.flatten().formErrors,
    };
  }

  try {
    const result = await generateSmartPlaylist({ prompt: validatedPrompt.data });
    return {
      message: 'success',
      playlist: result,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'error',
      errors: ['An unexpected error occurred. Please try again.'],
    };
  }
}
