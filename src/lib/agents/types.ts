export type AgentStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: AgentStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  result?: string;
  error?: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  type: AgentType;
  status: AgentStatus;
  createdAt: Date;
  updatedAt: Date;
  lastRun?: Date;
  configuration: Record<string, any>;
  tasks: Task[];
  modelId?: string; // Ollama model ID to use
}

export type AgentType = 
  | 'general'       // General purpose agent
  | 'browser'       // Browser navigation and data extraction
  | 'research'      // Deep research capabilities
  | 'instagram'     // Instagram management
  | 'jobs'          // Job application assistant
  | 'writing'       // Content writing
  | 'custom';       // Custom user-defined agent

export interface AgentTypeDefinition {
  type: AgentType;
  name: string;
  description: string;
  icon: string;
  configSchema: ConfigField[];
  available: boolean; // Whether this agent type is implemented yet
}

export interface ConfigField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number';
  required: boolean;
  default?: any;
  options?: {value: string, label: string}[]; // For select type
  placeholder?: string;
  helperText?: string;
}

// Available agent types with their configuration schemas
export const AGENT_TYPES: AgentTypeDefinition[] = [
  {
    type: 'general',
    name: 'General Assistant',
    description: 'A general-purpose AI assistant that can handle a variety of tasks through conversation.',
    icon: 'bot',
    available: true,
    configSchema: [
      {
        name: 'instructions',
        label: 'Agent Instructions',
        type: 'textarea',
        required: false,
        placeholder: 'Enter specific instructions for how this agent should behave...',
        helperText: 'Instructions that define the agent\'s behavior, expertise, and personality'
      },
      {
        name: 'temperature',
        label: 'Temperature',
        type: 'number',
        required: false,
        default: 0.7,
        helperText: 'Higher values make output more random, lower values make it more deterministic'
      }
    ]
  },
  // Add more agent types here...
];