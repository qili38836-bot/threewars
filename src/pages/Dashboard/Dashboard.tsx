import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Row, Col, Statistic, Card } from 'antd';
import { TrophyOutlined, RocketOutlined, AimOutlined } from '@ant-design/icons';
import CampaignCard from '../../components/CampaignCard';
import ProgressChart from '../../components/ProgressChart';
import { Campaign, CampaignStats } from '../../types/campaign';
import { useCampaignData } from '../../hooks';

const Dashboard: React.FC = () => {
  const { campaigns, stats, loading } = useCampaignData();

  // 页面动画配置
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 页面标题 */}
      <motion.div variants={itemVariants} className="text-center">
        <h1 className="text-4xl font-bold text-gradient mb-2">
          三大战役管理看板
        </h1>
        <p className="text-gray-600 text-lg">
          实时跟踪战役进展，助力目标达成
        </p>
      </motion.div>

      {/* 统计概览 */}
      <motion.div variants={itemVariants}>
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={8}>
            <Card className="glass-effect border-0 shadow-soft">
              <Statistic
                title="总战役数"
                value={stats?.totalCampaigns || 0}
                prefix={<TrophyOutlined className="text-primary-500" />}
                valueStyle={{ color: '#FF6B9D', fontSize: '2rem', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className="glass-effect border-0 shadow-soft">
              <Statistic
                title="进行中项目"
                value={stats?.inProgressSubCampaigns || 0}
                prefix={<RocketOutlined className="text-green-500" />}
                valueStyle={{ color: '#48BB78', fontSize: '2rem', fontWeight: 'bold' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className="glass-effect border-0 shadow-soft">
              <Statistic
                title="整体完成率"
                value={stats?.overallProgress || 0}
                suffix="%"
                prefix={<AimOutlined className="text-blue-500" />}
                valueStyle={{ color: '#4299E1', fontSize: '2rem', fontWeight: 'bold' }}
                precision={1}
              />
            </Card>
          </Col>
        </Row>
      </motion.div>

      {/* 三大战役卡片 */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          三大战役概览
        </h2>
        <Row gutter={[32, 32]} justify="center">
          {campaigns.map((campaign, index) => (
            <Col key={campaign.id} xs={24} lg={8}>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <CampaignCard
                  campaign={campaign}
                  index={index}
                />
              </motion.div>
            </Col>
          ))}
        </Row>
      </motion.div>

      {/* 数据可视化图表 */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          数据统计分析
        </h2>
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <Card 
              title="战役完成率对比" 
              className="glass-effect border-0 shadow-soft h-96"
            >
              <ProgressChart campaigns={campaigns} type="progress" />
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card 
              title="项目状态分布" 
              className="glass-effect border-0 shadow-soft h-96"
            >
              <ProgressChart campaigns={campaigns} type="status" />
            </Card>
          </Col>
        </Row>
      </motion.div>

      {/* 快速操作区域 */}
      <motion.div variants={itemVariants}>
        <Card className="glass-effect border-0 shadow-soft">
          <div className="text-center py-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              快速操作
            </h3>
            <div className="flex justify-center space-x-4">
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/campaign/new'}
              >
                新增战役
              </motion.button>
              <motion.button
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/history'}
              >
                查看历史
              </motion.button>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;