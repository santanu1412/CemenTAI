// src/ai/flows/summarize-historical-data.ts
'use server';

/**
 * @fileOverview Summarizes historical sensor data to identify trends and anomalies.
 *
 * - summarizeHistoricalData - A function that summarizes historical sensor data.
 * - SummarizeHistoricalDataInput - The input type for the summarizeHistoricalData function.
 * - SummarizeHistoricalDataOutput - The return type for the summarizeHistoricalData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHistoricalDataInputSchema = z.object({
  sensorId: z.string().describe('The ID of the sensor to summarize data for.'),
  startTime: z.string().describe('The start time for the data range (ISO format).'),
  endTime: z.string().describe('The end time for the data range (ISO format).'),
  data: z.string().describe('Historical data from the sensor in JSON format.'),
});

export type SummarizeHistoricalDataInput = z.infer<
  typeof SummarizeHistoricalDataInputSchema
>;

const SummarizeHistoricalDataOutputSchema = z.object({
  summary: z.string().describe('A summary of the historical sensor data.'),
});

export type SummarizeHistoricalDataOutput = z.infer<
  typeof SummarizeHistoricalDataOutputSchema
>;

export async function summarizeHistoricalData(
  input: SummarizeHistoricalDataInput
): Promise<SummarizeHistoricalDataOutput> {
  return summarizeHistoricalDataFlow(input);
}

const summarizeHistoricalDataPrompt = ai.definePrompt({
  name: 'summarizeHistoricalDataPrompt',
  input: {schema: SummarizeHistoricalDataInputSchema},
  output: {schema: SummarizeHistoricalDataOutputSchema},
  prompt: `You are an expert data analyst specializing in sensor data.

You will use the provided historical data to identify trends and anomalies.

Provide a concise summary of the sensor data, highlighting any significant patterns or deviations.

Sensor ID: {{{sensorId}}}
Start Time: {{{startTime}}}
End Time: {{{endTime}}}
Data: {{{data}}}
`,
});

const summarizeHistoricalDataFlow = ai.defineFlow(
  {
    name: 'summarizeHistoricalDataFlow',
    inputSchema: SummarizeHistoricalDataInputSchema,
    outputSchema: SummarizeHistoricalDataOutputSchema,
  },
  async input => {
    const {output} = await summarizeHistoricalDataPrompt(input);
    return output!;
  }
);
