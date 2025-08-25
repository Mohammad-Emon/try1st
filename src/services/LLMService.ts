import { AgentConfig, LLMResponse } from '../types';

export class LLMService {
  private config: AgentConfig;
  private apiKey?: string;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
  }

  async generateResponse(prompt: string): Promise<LLMResponse> {
    if (!this.apiKey) {
      throw new Error('API key not configured');
    }

    // Simulate API call to OpenRouter or other LLM provider
    const response = await this.callLLMAPI(prompt);
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      content: response.content,
      tokens: response.usage?.total_tokens || 0,
      model: this.config.model,
      timestamp: new Date(),
      streaming: this.config.streamingEnabled,
    };
  }

  async streamResponse(prompt: string, onChunk: (chunk: string) => void): Promise<LLMResponse> {
    if (!this.config.streamingEnabled) {
      return this.generateResponse(prompt);
    }

    // Simulate streaming response
    const fullResponse = await this.generateResponse(prompt);
    const words = fullResponse.content.split(' ');
    
    let accumulatedContent = '';
    for (const word of words) {
      accumulatedContent += word + ' ';
      onChunk(word + ' ');
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    return {
      ...fullResponse,
      content: accumulatedContent.trim(),
      streaming: true,
    };
  }

  private async callLLMAPI(prompt: string): Promise<any> {
    // This would be the actual API call to OpenRouter, OpenAI, etc.
    // For demo purposes, returning a mock response
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          content: `This is a simulated response to: "${prompt.substring(0, 50)}..."`,
          usage: { total_tokens: Math.floor(Math.random() * 100) + 50 }
        });
      }, 1000);
    });
  }

  getAvailableModels(): string[] {
    const freeModels = [
      'meta-llama/llama-3.2-3b-instruct:free',
      'microsoft/phi-3-mini-128k-instruct:free',
      'google/gemma-2-9b-it:free',
      'qwen/qwen-2-7b-instruct:free',
      'mistralai/mistral-7b-instruct:free'
    ];

    const paidModels = [
      'openai/gpt-4',
      'openai/gpt-3.5-turbo',
      'anthropic/claude-3-sonnet',
      'meta-llama/llama-3.1-70b-instruct',
      'google/gemini-pro'
    ];

    return [...freeModels, ...paidModels];
  }
}
