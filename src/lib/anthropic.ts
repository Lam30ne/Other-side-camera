import Anthropic from '@anthropic-ai/sdk'
import type { PhotoAnalysis, AnalysisRequest } from '@/types/analysis'
import {
  PHOTOGRAPHY_SYSTEM_PROMPT,
  buildStandardUserMessage,
  buildDeepResearchUserMessage,
} from './prompts'
import { parseAnalysisResponse } from './parse-analysis'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const MODEL = 'claude-sonnet-4-6'

export async function analyzePhoto(request: AnalysisRequest): Promise<PhotoAnalysis> {
  const imageBlock: Anthropic.ImageBlockParam =
    request.mode === 'url'
      ? {
          type: 'image',
          source: {
            type: 'url',
            url: request.imageUrl!,
          },
        }
      : {
          type: 'image',
          source: {
            type: 'base64',
            media_type: request.imageMediaType!,
            data: request.imageBase64!,
          },
        }

  const userText = request.deepResearch
    ? buildDeepResearchUserMessage()
    : buildStandardUserMessage()

  if (request.deepResearch) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      thinking: {
        type: 'enabled',
        budget_tokens: 10000,
      },
      system: PHOTOGRAPHY_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [imageBlock, { type: 'text', text: userText }],
        },
      ],
    })
    return extractAndParse(response)
  }

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: PHOTOGRAPHY_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: [imageBlock, { type: 'text', text: userText }],
      },
    ],
  })
  return extractAndParse(response)
}

function extractAndParse(response: Anthropic.Message): PhotoAnalysis {
  const textBlock = response.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text content in Claude response')
  }
  return parseAnalysisResponse(textBlock.text)
}
