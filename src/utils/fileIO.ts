import { CampaignData, Campaign, SubCampaignStatus } from '../types/campaign';

// 默认数据
const defaultCampaignData: CampaignData = {
  version: '1.0.0',
  lastUpdated: new Date().toISOString(),
  campaigns: [
    {
      id: 'campaign-1',
      name: '战役一：市场拓展',
      description: '专注于市场开拓和产品线扩展，提升市场占有率',
      order: 1,
      subCampaigns: [
        {
          id: 'sub-1-1',
          name: '华东区域市场开发',
          description: '针对华东区域进行全面的市场开发和渠道建设',
          phaseGoal: '完成华东区域重点城市的市场调研和渠道建设',
          annualGoal: '在华东区域建立完整的销售网络，实现年度销售目标',
          leader: '张三',
          responsible: '张三',
          keyProject: '华东区域渠道建设项目',
          collaboration: '市场部、销售部、运营部',
          quarterlyKPI: {
            Q1: '完成市场调研，确定目标城市',
            Q2: '建立3个重点城市的销售网点',
            Q3: '完成团队招聘和培训',
            Q4: '实现销售目标，评估效果'
          },
          timeline: {
            startDate: '2024-01-01',
            endDate: '2024-12-31',
            progress: 65
          },
          status: SubCampaignStatus.IN_PROGRESS,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        },
        {
          id: 'sub-1-2',
          name: '产品线扩展',
          description: '开发和推广新的产品线，扩大市场覆盖面',
          phaseGoal: '完成新产品线的市场验证和初步推广',
          annualGoal: '建立完整的产品矩阵，满足不同客户需求',
          leader: '李四',
          responsible: '李四',
          keyProject: '新产品开发与推广项目',
          collaboration: '产品部、技术部、市场部',
          quarterlyKPI: {
            Q1: '完成产品需求调研',
            Q2: '完成产品开发和测试',
            Q3: '开始市场推广',
            Q4: '评估市场反馈，优化产品'
          },
          timeline: {
            startDate: '2024-02-01',
            endDate: '2024-11-30',
            progress: 45
          },
          status: SubCampaignStatus.IN_PROGRESS,
          createdAt: '2024-02-01T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      ],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 'campaign-2',
      name: '战役二：运营优化',
      description: '优化内部运营流程，提升服务质量和运营效率',
      order: 2,
      subCampaigns: [
        {
          id: 'sub-2-1',
          name: '客户服务体系升级',
          description: '建立标准化的客户服务流程和质量监控体系',
          phaseGoal: '建立标准化的客户服务流程和质量监控体系',
          annualGoal: '提升客户满意度至95%以上，降低客户流失率',
          leader: '王五',
          responsible: '王五',
          keyProject: '客户服务体系重构项目',
          collaboration: '客服部、质量部、IT部',
          quarterlyKPI: {
            Q1: '完成现状分析和需求梳理',
            Q2: '建立新的服务流程和标准',
            Q3: '完成系统升级和人员培训',
            Q4: '全面实施并评估效果'
          },
          timeline: {
            startDate: '2024-01-15',
            endDate: '2024-10-31',
            progress: 80
          },
          status: SubCampaignStatus.IN_PROGRESS,
          createdAt: '2024-01-15T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      ],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 'campaign-3',
      name: '战役三：技术创新',
      description: '推动技术创新和数字化转型，提升核心竞争力',
      order: 3,
      subCampaigns: [
        {
          id: 'sub-3-1',
          name: 'AI技术应用研发',
          description: '研发和应用AI技术，提升业务智能化水平',
          phaseGoal: '完成AI技术在核心业务场景的应用验证',
          annualGoal: '建立AI技术能力，提升业务效率和用户体验',
          leader: '赵六',
          responsible: '赵六',
          keyProject: 'AI技术研发与应用项目',
          collaboration: '技术部、产品部、数据部',
          quarterlyKPI: {
            Q1: '完成技术调研和方案设计',
            Q2: '完成核心算法开发',
            Q3: '完成系统集成和测试',
            Q4: '上线应用并评估效果'
          },
          timeline: {
            startDate: '2024-03-01',
            endDate: '2024-12-31',
            progress: 30
          },
          status: SubCampaignStatus.IN_PROGRESS,
          createdAt: '2024-03-01T00:00:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      ],
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z'
    }
  ]
};

// 本地存储键名
const STORAGE_KEY = 'campaign-manager-data';

// 加载战役数据
export const loadCampaignData = async (): Promise<CampaignData> => {
  try {
    // 在浏览器环境中使用 localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return data;
      }
    }
    
    // 如果没有存储的数据，返回默认数据
    return defaultCampaignData;
  } catch (error) {
    console.error('Failed to load campaign data:', error);
    return defaultCampaignData;
  }
};

// 保存战役数据
export const saveCampaignData = async (data: CampaignData): Promise<void> => {
  try {
    // 在浏览器环境中使用 localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    
    // 保存历史快照
    await saveHistorySnapshot(data);
  } catch (error) {
    console.error('Failed to save campaign data:', error);
    throw error;
  }
};

// 保存历史快照
export const saveHistorySnapshot = async (data: CampaignData): Promise<void> => {
  try {
    if (typeof window !== 'undefined') {
      const timestamp = new Date().toISOString();
      const snapshotKey = `${STORAGE_KEY}-history-${timestamp}`;
      
      // 保存快照
      localStorage.setItem(snapshotKey, JSON.stringify({
        id: snapshotKey,
        timestamp,
        data,
        summary: generateChangeSummary(data)
      }));
      
      // 清理旧快照（保留最近100个）
      await cleanupOldSnapshots();
    }
  } catch (error) {
    console.error('Failed to save history snapshot:', error);
  }
};

// 生成变更摘要
const generateChangeSummary = (data: CampaignData): string => {
  const totalCampaigns = data.campaigns.length;
  const totalSubCampaigns = data.campaigns.reduce((sum, c) => sum + (c.subCampaigns?.length || 0), 0);
  return `更新了${totalCampaigns}个战役，共${totalSubCampaigns}个分战役`;
};

// 清理旧快照
const cleanupOldSnapshots = async (): Promise<void> => {
  try {
    if (typeof window !== 'undefined') {
      const keys = Object.keys(localStorage).filter(key => 
        key.startsWith(`${STORAGE_KEY}-history-`)
      );
      
      // 按时间排序，保留最新的100个
      keys.sort().reverse();
      
      if (keys.length > 100) {
        const keysToDelete = keys.slice(100);
        keysToDelete.forEach(key => localStorage.removeItem(key));
      }
    }
  } catch (error) {
    console.error('Failed to cleanup old snapshots:', error);
  }
};

// 加载历史快照列表
export const loadHistorySnapshots = async (): Promise<any[]> => {
  try {
    if (typeof window !== 'undefined') {
      const keys = Object.keys(localStorage).filter(key => 
        key.startsWith(`${STORAGE_KEY}-history-`)
      );
      
      const snapshots = keys.map(key => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
      }).filter(Boolean);
      
      // 按时间倒序排列
      return snapshots.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
    }
    
    return [];
  } catch (error) {
    console.error('Failed to load history snapshots:', error);
    return [];
  }
};

// 导出数据为JSON文件
export const exportDataAsJSON = (data: CampaignData): void => {
  try {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `campaign-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error('Failed to export data:', error);
    throw error;
  }
};

// 从JSON文件导入数据
export const importDataFromJSON = (file: File): Promise<CampaignData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve(data);
      } catch (error) {
        reject(new Error('无效的JSON文件格式'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('文件读取失败'));
    };
    
    reader.readAsText(file);
  });
};