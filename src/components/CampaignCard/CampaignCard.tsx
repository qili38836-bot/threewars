import React from 'react';
import { Card, Progress, Button } from 'antd';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Campaign, SubCampaignStatus } from '../../types/campaign';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';

interface CampaignCardProps {
  campaign: Campaign;
  index: number;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, index }) => {
  const navigate = useNavigate();

  // 计算战役整体完成百分比
  const calculateProgress = () => {
    if (!campaign.subCampaigns || campaign.subCampaigns.length === 0) {
      return 0;
    }
    
    const totalProgress = campaign.subCampaigns.reduce(
      (sum, subCampaign) => {
        // 添加安全检查，确保timeline和progress存在
        const progress = subCampaign.timeline?.progress || 0;
        return sum + progress;
      },
      0
    );
    
    return Math.round(totalProgress / campaign.subCampaigns.length);
  };

  // 获取战役状态
  const getCampaignStatus = () => {
    if (!campaign.subCampaigns || campaign.subCampaigns.length === 0) {
      return { text: '暂无项目', color: 'gray' };
    }

    const completedCount = campaign.subCampaigns.filter(
      sub => sub.status === SubCampaignStatus.COMPLETED
    ).length;
    
    const inProgressCount = campaign.subCampaigns.filter(
      sub => sub.status === SubCampaignStatus.IN_PROGRESS
    ).length;
    
    const delayedCount = campaign.subCampaigns.filter(
      sub => sub.status === SubCampaignStatus.DELAYED
    ).length;

    if (completedCount === campaign.subCampaigns.length) {
      return { text: '已完成', color: 'green' };
    } else if (delayedCount > 0) {
      return { text: '有延期', color: 'red' };
    } else if (inProgressCount > 0) {
      return { text: '进行中', color: 'blue' };
    } else {
      return { text: '未开始', color: 'gray' };
    }
  };

  const progress = calculateProgress();
  const status = getCampaignStatus();

  // 渐变色配置
  const gradients = [
    'from-pink-500 to-rose-500',
    'from-purple-500 to-indigo-500',
    'from-blue-500 to-cyan-500',
  ];

  const handleViewDetails = () => {
    navigate(`/campaign/${campaign.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card
        className="glass-effect border-0 shadow-soft hover:shadow-strong transition-all duration-300 h-full"
        bodyStyle={{ padding: 0 }}
      >
        {/* 卡片头部 - 渐变背景 */}
        <div className={`bg-gradient-to-r ${gradients[index % 3]} p-6 text-white relative overflow-hidden`}>
          {/* 装饰性背景图案 */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="10" fill="currentColor" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">{campaign.name}</h3>
            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded-full text-xs font-medium bg-white/20`}>
                {status.text}
              </span>
              <span className="text-sm opacity-90">
                {campaign.subCampaigns?.length || 0} 个项目
              </span>
            </div>
          </div>
        </div>

        {/* 卡片内容 */}
        <div className="p-6">
          {/* 进度环形图 */}
          <div className="text-center mb-6">
            <Progress
              type="circle"
              percent={progress}
              size={120}
              strokeColor={{
                '0%': '#FF6B9D',
                '100%': '#FFA7C4',
              }}
              trailColor="#f0f0f0"
              strokeWidth={8}
              format={(percent) => (
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{percent}%</div>
                  <div className="text-xs text-gray-500">完成率</div>
                </div>
              )}
            />
          </div>

          {/* 项目统计 */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800">
                {campaign.subCampaigns?.filter(sub => sub.status === SubCampaignStatus.COMPLETED).length || 0}
              </div>
              <div className="text-xs text-gray-500">已完成</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800">
                {campaign.subCampaigns?.filter(sub => sub.status === SubCampaignStatus.IN_PROGRESS).length || 0}
              </div>
              <div className="text-xs text-gray-500">进行中</div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex space-x-2">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              onClick={handleViewDetails}
              className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 border-0"
            >
              查看详情
            </Button>
            <Button
              icon={<EditOutlined />}
              onClick={handleViewDetails}
              className="flex-1"
            >
              管理
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default CampaignCard;