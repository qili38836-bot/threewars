import { contextBridge, ipcRenderer } from 'electron';

// 暴露安全的API给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 文件操作
  saveFile: (filePath: string, data: string) => 
    ipcRenderer.invoke('save-file', filePath, data),
  
  readFile: (filePath: string) => 
    ipcRenderer.invoke('read-file', filePath),

  // 数据导入导出
  onImportData: (callback: (data: string) => void) => {
    ipcRenderer.on('import-data', (event, data) => callback(data));
  },

  onExportData: (callback: (filePath: string) => void) => {
    ipcRenderer.on('export-data', (event, filePath) => callback(filePath));
  },

  // 移除监听器
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  }
});

// 类型声明
declare global {
  interface Window {
    electronAPI: {
      saveFile: (filePath: string, data: string) => Promise<{ success: boolean; error?: string }>;
      readFile: (filePath: string) => Promise<{ success: boolean; data?: string; error?: string }>;
      onImportData: (callback: (data: string) => void) => void;
      onExportData: (callback: (filePath: string) => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}