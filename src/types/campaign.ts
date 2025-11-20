// 分战役状态枚举
export enum SubCampaignStatus {
  NOT_STARTED = '未开始',
  IN_PROGRESS = '进行中',
  COMPLETED = '已完成',
  DELAYED = '延期'
}

// 季度关键指标
export interface QuarterlyKPI {
  Q1: string;
  Q2: string;
  Q3: string;
  Q4: string;
}

// 时间线信息
export interface Timeline {
  startDate: string; // ISO 8601 格式
  endDate: string;   // ISO 8601 格式
  progress: number;  // 0-100 的进度百分比
}

// 分战役接口
export interface SubCampaign {
  id: string;
  name: string;
  description: string;
  phaseGoal: string;        // 阶段性目标
  annualGoal: string;       // 全年目标
  leader: string;           // 主将（负责人）
  responsible: string;
  keyProject: string;       // 关键项目
  collaboration: string;    // 协同（协作人员/部门）
  quarterlyKPI: QuarterlyKPI; // 季度关键指标
  timeline: Timeline;       // 时间进度
  status: SubCampaignStatus; // 完成情况
  createdAt: string;        // 创建时间
  updatedAt: string;        // 更新时间
}

// 战役接口
export interface Campaign {
  id: string;
  name: string;
  description: string;      // 战役描述
  order: number;            // 显示顺序
  subCampaigns: SubCampaign[];
  createdAt: string;
  updatedAt: string;
}

// 整体数据结构
export interface CampaignData {
  version: string;
  lastUpdated: string;
  campaigns: Campaign[];
}

// 历史快照接口
export interface HistorySnapshot {
  id: string;
  timestamp: string;
  description: string;
  data: CampaignData;
  summary: string;          // 变更摘要，如"更新了2个分战役"
}

// 表单数据接口（用于新增/编辑分战役）
export interface SubCampaignFormData {
  name: string;
  description: string;
  phaseGoal: string;
  annualGoal: string;
  leader: string;
  keyProject: string;
  collaboration: string;
  quarterlyKPI: QuarterlyKPI;
  timeline: Timeline;
  status: SubCampaignStatus;
  responsible: string;
}

// 战役统计数据
export interface CampaignStats {
  totalCampaigns: number;
  totalSubCampaigns: number;
  completedSubCampaigns: number;
  inProgressSubCampaigns: number;
  delayedSubCampaigns: number;
  overallProgress: number;  // 整体完成百分比
}

// 图表数据接口
export interface ChartData {
  campaignProgress: Array<{
    name: string;
    progress: number;
    total: number;
    completed: number;
  }>;
  statusDistribution: Array<{
    status: string;
    count: number;
    percentage: number;
  }>;
  progressTrend: Array<{
    date: string;
    progress: number;
  }>;
}