import { AgentConfig, Command, LLMResponse } from '../types';

export abstract class GuruCliAgent {
  protected id: string;
  protected name: string;
  protected config: AgentConfig;
  protected isRunning: boolean = false;
  protected currentTask?: string;

  constructor(id: string, name: string, config: AgentConfig) {
    this.id = id;
    this.name = name;
    this.config = config;
  }

  abstract initialize(): Promise<void>;
  abstract execute(command: Command): Promise<any>;
  abstract cleanup(): Promise<void>;

  // Core methods
  async start(): Promise<void> {
    if (this.isRunning) {
      throw new Error('Agent is already running');
    }
    
    await this.initialize();
    this.isRunning = true;
    console.log(`Agent ${this.name} started`);
  }

  async stop(): Promise<void> {
    if (!this.isRunning) {
      return;
    }

    await this.cleanup();
    this.isRunning = false;
    this.currentTask = undefined;
    console.log(`Agent ${this.name} stopped`);
  }

  async pause(): Promise<void> {
    // Implementation for pausing agent
    console.log(`Agent ${this.name} paused`);
  }

  async resume(): Promise<void> {
    // Implementation for resuming agent
    console.log(`Agent ${this.name} resumed`);
  }

  // Getters
  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getConfig(): AgentConfig {
    return { ...this.config };
  }

  isActive(): boolean {
    return this.isRunning;
  }

  getCurrentTask(): string | undefined {
    return this.currentTask;
  }

  // Configuration
  updateConfig(config: Partial<AgentConfig>): void {
    this.config = { ...this.config, ...config };
  }

  // Logging and monitoring
  protected log(level: 'info' | 'warn' | 'error', message: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${level.toUpperCase()}] [${this.name}] ${message}`);
  }
}
