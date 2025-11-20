import { useState, useEffect } from 'react';
import { Campaign, CampaignData, CampaignStats, SubCampaignStatus } from '../types/campaign';
import { loadCampaignData, saveCampaignData } from '../utils/fileIO';

export const useCampaignData = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 计算统计数据
  const calculateStats = (campaigns: Campaign[]): CampaignStats => {
    const totalCampaigns = campaigns.length;
    const allSubCampaigns = campaigns.flatMap(c => c.subCampaigns || []);
    const totalSubCampaigns = allSubCampaigns.length;
    
    const completedSubCampaigns = allSubCampaigns.filter(
      sub => sub.status === SubCampaignStatus.COMPLETED
    ).length;
    
    const inProgressSubCampaigns = allSubCampaigns.filter(
      sub => sub.status === SubCampaignStatus.IN_PROGRESS
    ).length;
    
    const delayedSubCampaigns = allSubCampaigns.filter(
      sub => sub.status === SubCampaignStatus.DELAYED
    ).length;

    const overallProgress = totalSubCampaigns > 0 
      ? allSubCampaigns.reduce((sum, sub) => sum + sub.timeline.progress, 0) / totalSubCampaigns
      : 0;

    return {
      totalCampaigns,
      totalSubCampaigns,
      completedSubCampaigns,
      inProgressSubCampaigns,
      delayedSubCampaigns,
      overallProgress: Math.round(overallProgress * 10) / 10,
    };
  };

  const [stats, setStats] = useState<CampaignStats>({
    totalCampaigns: 0,
    totalSubCampaigns: 0,
    completedSubCampaigns: 0,
    inProgressSubCampaigns: 0,
    delayedSubCampaigns: 0,
    overallProgress: 0,
  });

  // 加载数据
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await loadCampaignData();
      setCampaigns(data.campaigns);
      setStats(calculateStats(data.campaigns));
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载数据失败');
    } finally {
      setLoading(false);
    }
  };

  // 保存数据
  const saveData = async (newCampaigns: Campaign[]) => {
    try {
      const data: CampaignData = {
        version: '1.0.0',
        campaigns: newCampaigns,
        lastUpdated: new Date().toISOString(),
      };
      await saveCampaignData(data);
      setCampaigns(newCampaigns);
      setStats(calculateStats(newCampaigns));
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存数据失败');
    }
  };

  // 添加战役
  const addCampaign = async (campaign: Omit<Campaign, 'id'>) => {
    const newCampaign: Campaign = {
      ...campaign,
      id: Date.now().toString(),
    };
    const newCampaigns = [...campaigns, newCampaign];
    await saveData(newCampaigns);
  };

  // 更新战役
  const updateCampaign = async (id: string, updates: Partial<Campaign>) => {
    const newCampaigns = campaigns.map(campaign =>
      campaign.id === id ? { ...campaign, ...updates } : campaign
    );
    await saveData(newCampaigns);
  };

  // 删除战役
  const deleteCampaign = async (id: string) => {
    const newCampaigns = campaigns.filter(campaign => campaign.id !== id);
    await saveData(newCampaigns);
  };

  // 添加分战役
  const addSubCampaign = async (campaignId: string, subCampaign: any) => {
    const newSubCampaign = {
      ...subCampaign,
      id: Date.now().toString(),
    };
    
    const newCampaigns = campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        return {
          ...campaign,
          subCampaigns: [...(campaign.subCampaigns || []), newSubCampaign],
        };
      }
      return campaign;
    });
    
    await saveData(newCampaigns);
  };

  // 更新分战役
  const updateSubCampaign = async (campaignId: string, subCampaignId: string, updates: any) => {
    const newCampaigns = campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        return {
          ...campaign,
          subCampaigns: (campaign.subCampaigns || []).map(sub =>
            sub.id === subCampaignId ? { ...sub, ...updates } : sub
          ),
        };
      }
      return campaign;
    });
    
    await saveData(newCampaigns);
  };

  // 删除分战役
  const deleteSubCampaign = async (campaignId: string, subCampaignId: string) => {
    const newCampaigns = campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        return {
          ...campaign,
          subCampaigns: (campaign.subCampaigns || []).filter(sub => sub.id !== subCampaignId),
        };
      }
      return campaign;
    });
    
    await saveData(newCampaigns);
  };

  // 初始化加载
  useEffect(() => {
    loadData();
  }, []);

  return {
    campaigns,
    stats,
    loading,
    error,
    loadData,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    addSubCampaign,
    updateSubCampaign,
    deleteSubCampaign,
  };
};