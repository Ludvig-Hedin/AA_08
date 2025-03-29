import { v4 as uuidv4 } from 'uuid';
import { Agent, AgentType, Task } from './types';

// This is a mock database for now
// In a real implementation, this would be stored in a database
let agents: Agent[] = [];

export const agentService = {
  // Get all agents
  getAgents: async (): Promise<Agent[]> => {
    return [...agents];
  },

  // Get agent by ID
  getAgentById: async (id: string): Promise<Agent | null> => {
    const agent = agents.find(a => a.id === id);
    return agent ? { ...agent } : null;
  },

  // Create a new agent
  createAgent: async (
    name: string,
    description: string,
    type: AgentType,
    configuration: Record<string, any>,
    modelId?: string
  ): Promise<Agent> => {
    const newAgent: Agent = {
      id: uuidv4(),
      name,
      description,
      type,
      status: 'idle',
      createdAt: new Date(),
      updatedAt: new Date(),
      configuration,
      tasks: [],
      modelId
    };

    agents.push(newAgent);
    return { ...newAgent };
  },

  // Update an agent
  updateAgent: async (
    id: string,
    updates: Partial<Omit<Agent, 'id' | 'createdAt' | 'tasks'>>
  ): Promise<Agent | null> => {
    const index = agents.findIndex(a => a.id === id);
    if (index === -1) return null;

    const updatedAgent = {
      ...agents[index],
      ...updates,
      updatedAt: new Date()
    };

    agents[index] = updatedAgent;
    return { ...updatedAgent };
  },

  // Delete an agent
  deleteAgent: async (id: string): Promise<boolean> => {
    const initialLength = agents.length;
    agents = agents.filter(a => a.id !== id);
    return agents.length < initialLength;
  },

  // Run an agent (simulate execution)
  runAgent: async (agentId: string): Promise<Agent | null> => {
    const agent = await agentService.getAgentById(agentId);
    if (!agent) return null;

    // Update agent status to running
    const updatedAgent = await agentService.updateAgent(agentId, { 
      status: 'running', 
      lastRun: new Date() 
    });

    // Simulate agent execution (in a real app, this would trigger actual agent logic)
    // For demo purposes, we'll just set a timeout to mark it as completed
    setTimeout(async () => {
      await agentService.updateAgent(agentId, { status: 'completed' });
    }, 5000);

    return updatedAgent;
  },
};