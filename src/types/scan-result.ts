export interface WapitiResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: WapitiVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface WapitiVulnerability {
  id: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  url: string;
  parameter?: string;
  description: string;
  solution?: string;
  cwe?: string;
  timestamp: Date;
}

export interface WapitiOptions {
  target: string;
  scope?: string;
  format?: 'json' | 'html' | 'xml';
  modules?: string[];
  auth?: {
    type: 'basic' | 'digest' | 'ntlm';
    username: string;
    password: string;
  };
  cookie?: string;
  timeout?: number;
  verbose?: boolean;
}

