import { Workflow, WorkflowStep, WorkflowAnalytics } from '../types';

export class WorkflowManager {
  private workflows: Map<string, Workflow> = new Map();
  private executionQueue: string[] = [];
  private isProcessing: boolean = false;

  async executeWorkflow(workflowId: string): Promise<void> {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`);
    }

    this.updateWorkflowStatus(workflowId, 'active');
    
    try {
      const startTime = Date.now();
      
      for (const step of workflow.steps) {
        if (workflow.status === 'paused') {
          break;
        }

        await this.executeStep(workflowId, step);
      }

      const executionTime = Date.now() - startTime;
      this.updateAnalytics(workflowId, true, executionTime);
      this.updateWorkflowStatus(workflowId, 'completed');
      
    } catch (error) {
      this.updateAnalytics(workflowId, false, 0);
      this.updateWorkflowStatus(workflowId, 'failed');
      throw error;
    }
  }

  private async executeStep(workflowId: string, step: WorkflowStep): Promise<void> {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) return;

    // Update step status
    this.updateStepStatus(workflowId, step.id, 'running');

    try {
      // Execute step based on type
      switch (step.type) {
        case 'llm':
          await this.executeLLMStep(step);
          break;
        case 'browser':
          await this.executeBrowserStep(step);
          break;
        case 'api':
          await this.executeAPIStep(step);
          break;
        case 'condition':
          await this.executeConditionStep(step);
          break;
        case 'loop':
          await this.executeLoopStep(step);
          break;
        default:
          throw new Error(`Unknown step type: ${step.type}`);
      }

      this.updateStepStatus(workflowId, step.id, 'completed');
      
    } catch (error) {
      this.updateStepStatus(workflowId, step.id, 'failed');
      throw error;
    }
  }

  private async executeLLMStep(step: WorkflowStep): Promise<void> {
    console.log(`Executing LLM step: ${step.name}`);
    // Simulate LLM API call
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  private async executeBrowserStep(step: WorkflowStep): Promise<void> {
    console.log(`Executing browser step: ${step.name}`);
    // Simulate browser automation
    await new Promise(resolve => setTimeout(resolve, 1500));
  }

  private async executeAPIStep(step: WorkflowStep): Promise<void> {
    console.log(`Executing API step: ${step.name}`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  private async executeConditionStep(step: WorkflowStep): Promise<void> {
    console.log(`Executing condition step: ${step.name}`);
    // Simulate condition evaluation
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  private async executeLoopStep(step: WorkflowStep): Promise<void> {
    console.log(`Executing loop step: ${step.name}`);
    // Simulate loop execution
    await new Promise(resolve => setTimeout(resolve, 3000));
  }

  private updateWorkflowStatus(workflowId: string, status: Workflow['status']): void {
    const workflow = this.workflows.get(workflowId);
    if (workflow) {
      workflow.status = status;
      this.workflows.set(workflowId, workflow);
    }
  }

  private updateStepStatus(workflowId: string, stepId: string, status: WorkflowStep['status']): void {
    const workflow = this.workflows.get(workflowId);
    if (workflow) {
      const step = workflow.steps.find(s => s.id === stepId);
      if (step) {
        step.status = status;
        this.workflows.set(workflowId, workflow);
      }
    }
  }

  private updateAnalytics(workflowId: string, success: boolean, executionTime: number): void {
    const workflow = this.workflows.get(workflowId);
    if (workflow) {
      const analytics = workflow.analytics;
      analytics.executionCount++;
      analytics.lastExecution = new Date();
      
      if (success) {
        const totalTime = analytics.averageExecutionTime * (analytics.executionCount - 1) + executionTime;
        analytics.averageExecutionTime = totalTime / analytics.executionCount;
      }
      
      analytics.successRate = analytics.executionCount > 0 ? 
        (analytics.executionCount - analytics.errors.length) / analytics.executionCount : 0;
      
      this.workflows.set(workflowId, workflow);
    }
  }

  addWorkflow(workflow: Workflow): void {
    this.workflows.set(workflow.id, workflow);
  }

  getWorkflow(id: string): Workflow | undefined {
    return this.workflows.get(id);
  }

  getAllWorkflows(): Workflow[] {
    return Array.from(this.workflows.values());
  }

  pauseWorkflow(workflowId: string): void {
    this.updateWorkflowStatus(workflowId, 'paused');
  }

  resumeWorkflow(workflowId: string): void {
    this.updateWorkflowStatus(workflowId, 'active');
  }

  deleteWorkflow(workflowId: string): void {
    this.workflows.delete(workflowId);
  }
}
