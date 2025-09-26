// src/ai/flows/suggest-loading-data-requests.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest commonly requested loading data.
 *
 * It suggests data points like time, person count, truck photo, and observations to help admins quickly configure loading tasks.
 * @interface SuggestLoadingDataRequestsInput - The input for the suggestLoadingDataRequests flow, which is a simple query.
 * @interface SuggestLoadingDataRequestsOutput - The output of the suggestLoadingDataRequests flow, containing suggested data requests.
 * @function suggestLoadingDataRequests - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLoadingDataRequestsInputSchema = z.string().describe('A query describing the loading task.');
export type SuggestLoadingDataRequestsInput = z.infer<typeof SuggestLoadingDataRequestsInputSchema>;

const SuggestLoadingDataRequestsOutputSchema = z.object({
  suggestedDataRequests: z.array(
    z.string().describe('A suggested data request for the loading task.')
  ).describe('A list of suggested data requests based on the input query.'),
});

export type SuggestLoadingDataRequestsOutput = z.infer<typeof SuggestLoadingDataRequestsOutputSchema>;

export async function suggestLoadingDataRequests(input: SuggestLoadingDataRequestsInput): Promise<SuggestLoadingDataRequestsOutput> {
  return suggestLoadingDataRequestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLoadingDataRequestsPrompt',
  input: {schema: SuggestLoadingDataRequestsInputSchema},
  output: {schema: SuggestLoadingDataRequestsOutputSchema},
  prompt: `Based on the loading task described in the query: "{{query}}", suggest a list of commonly requested data points that would be helpful for the admin to configure the loading task. Consider data points such as time, person count, truck photo, and observations. Return as a JSON array of strings.

Example:
["Time of loading start", "Number of people involved", "Photo of the truck", "Any observations about the loading process"]
`,
});

const suggestLoadingDataRequestsFlow = ai.defineFlow(
  {
    name: 'suggestLoadingDataRequestsFlow',
    inputSchema: SuggestLoadingDataRequestsInputSchema,
    outputSchema: SuggestLoadingDataRequestsOutputSchema,
  },
  async input => {
    const {output} = await prompt({query: input});
    return output!;
  }
);