import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [scope, setScope] = useState('folder');
  const [format, setFormat] = useState<'json' | 'html' | 'xml'>('json');
  const [modules, setModules] = useState<string[]>([]);
  const [authType, setAuthType] = useState<'basic' | 'digest' | 'ntlm'>('basic');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [cookie, setCookie] = useState('');
  const [timeout, setTimeout] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        scope: scope !== 'folder' ? scope : undefined,
        format,
        modules: modules.length > 0 ? modules : undefined,
        auth: username && password ? { type: authType, username, password } : undefined,
        cookie: cookie || undefined,
        timeout: timeout > 0 ? timeout : undefined
      });
    }
  };

  const toggleModule = (module: string) => {
    setModules(prev => 
      prev.includes(module) 
        ? prev.filter(m => m !== module)
        : [...prev, module]
    );
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Wapiti Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Scope</label>
          <select value={scope} onChange={(e) => setScope(e.target.value)} className="glass-input neon-input" disabled={isScanning}>
            <option value="folder">Folder</option>
            <option value="page">Page</option>
            <option value="url">URL</option>
            <option value="punk">Punk</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Output Format</label>
          <select value={format} onChange={(e) => setFormat(e.target.value as 'json' | 'html' | 'xml')} className="glass-input neon-input" disabled={isScanning}>
            <option value="json">JSON</option>
            <option value="html">HTML</option>
            <option value="xml">XML</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Modules</label>
          <div className="checkbox-group">
            {['xss', 'sql', 'file', 'exec', 'crlf', 'ssrf', 'xxe', 'permanentxss'].map(module => (
              <label key={module} className="checkbox-label">
                <input type="checkbox" checked={modules.includes(module)} onChange={() => toggleModule(module)} disabled={isScanning} className="neon-checkbox" />
                <span>{module}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Authentication Type</label>
          <select value={authType} onChange={(e) => setAuthType(e.target.value as 'basic' | 'digest' | 'ntlm')} className="glass-input neon-input" disabled={isScanning}>
            <option value="basic">Basic</option>
            <option value="digest">Digest</option>
            <option value="ntlm">NTLM</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Cookie (optional)</label>
          <input type="text" value={cookie} onChange={(e) => setCookie(e.target.value)} placeholder="session=abc123" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="5" max="120" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Wapiti Scan'}
        </button>
      </form>
    </div>
  );
};
