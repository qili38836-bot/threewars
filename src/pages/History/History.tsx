import React, { useState, useEffect } from 'react';
import { 
  Card, 
  List, 
  Button, 
  Modal, 
  message, 
  Popconfirm, 
  Empty, 
  Tag, 
  Space,
  Tooltip,
  Typography,
  Row,
  Col
} from 'antd';
import { 
  HistoryOutlined, 
  RollbackOutlined, 
  DeleteOutlined, 
  DownloadOutlined,
  EyeOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import { HistorySnapshot } from '../../types/campaign';

const { Title, Text } = Typography;

const History: React.FC = () => {
  const [historySnapshots, setHistorySnapshots] = useState<HistorySnapshot[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewData, setPreviewData] = useState<HistorySnapshot | null>(null);

  useEffect(() => {
    loadHistorySnapshots();
  }, []);

  const loadHistorySnapshots = () => {
    try {
      const savedHistory = localStorage.getItem('campaign-history');
      if (savedHistory) {
        const history = JSON.parse(savedHistory);
        setHistorySnapshots(history);
      }
    } catch (error) {
      console.error('加载历史记录失败:', error);
      message.error('加载历史记录失败');
    }
  };

  const restoreSnapshot = (snapshot: HistorySnapshot) => {
    try {
      localStorage.setItem('campaign-data', JSON.stringify(snapshot.data));
      message.success('数据恢复成功');
      // 刷新页面以重新加载数据
      window.location.reload();
    } catch (error) {
      console.error('恢复数据失败:', error);
      message.error('恢复数据失败');
    }
  };

  const deleteSnapshot = (snapshotId: string) => {
    try {
      const updatedHistory = historySnapshots.filter(s => s.id !== snapshotId);
      localStorage.setItem('campaign-history', JSON.stringify(updatedHistory));
      setHistorySnapshots(updatedHistory);
      message.success('历史记录删除成功');
    } catch (error) {
      console.error('删除历史记录失败:', error);
      message.error('删除历史记录失败');
    }
  };

  const exportSnapshot = (snapshot: HistorySnapshot) => {
    try {
      const dataStr = JSON.stringify(snapshot.data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `campaign-data-${dayjs(snapshot.timestamp).format('YYYY-MM-DD-HH-mm-ss')}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      message.success('数据导出成功');
    } catch (error) {
      console.error('导出数据失败:', error);
      message.error('导出数据失败');
    }
  };

  const previewSnapshot = (snapshot: HistorySnapshot) => {
    setPreviewData(snapshot);
    setPreviewVisible(true);
  };

  const getSnapshotStats = (snapshot: HistorySnapshot) => {
    const campaigns = snapshot.data.campaigns || [];
    const totalCampaigns = campaigns.length;
    const totalSubCampaigns = campaigns.reduce((sum, campaign) => 
      sum + (campaign.subCampaigns?.length || 0), 0
    );
    
    return { totalCampaigns, totalSubCampaigns };
  };

  const renderSnapshotItem = (snapshot: HistorySnapshot) => {
    const stats = getSnapshotStats(snapshot);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <List.Item
          key={snapshot.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4 p-4 hover:shadow-md transition-shadow"
        >
          <div className="w-full">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <HistoryOutlined className="text-white text-lg" />
                </div>
                <div>
                  <Title level={5} className="mb-1">
                    {snapshot.description}
                  </Title>
                  <div className="flex items-center space-x-2 text-gray-500">
                    <CalendarOutlined />
                    <Text className="text-sm">
                      {dayjs(snapshot.timestamp).format('YYYY-MM-DD HH:mm:ss')}
                    </Text>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Tag color="blue">{stats.totalCampaigns} 个战役</Tag>
                <Tag color="green">{stats.totalSubCampaigns} 个分战役</Tag>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-gray-600 text-sm">
                版本 ID: {snapshot.id.slice(0, 8)}...
              </div>
              
              <Space>
                <Tooltip title="预览数据">
                  <Button
                    type="text"
                    icon={<EyeOutlined />}
                    onClick={() => previewSnapshot(snapshot)}
                    className="text-blue-500 hover:text-blue-700"
                  />
                </Tooltip>
                
                <Tooltip title="导出数据">
                  <Button
                    type="text"
                    icon={<DownloadOutlined />}
                    onClick={() => exportSnapshot(snapshot)}
                    className="text-green-500 hover:text-green-700"
                  />
                </Tooltip>
                
                <Popconfirm
                  title="确定恢复到这个版本吗？"
                  description="当前数据将被覆盖，请确保已备份重要数据。"
                  onConfirm={() => restoreSnapshot(snapshot)}
                  okText="确定"
                  cancelText="取消"
                >
                  <Tooltip title="恢复到此版本">
                    <Button
                      type="text"
                      icon={<RollbackOutlined />}
                      className="text-orange-500 hover:text-orange-700"
                    />
                  </Tooltip>
                </Popconfirm>
                
                <Popconfirm
                  title="确定删除这个历史记录吗？"
                  onConfirm={() => deleteSnapshot(snapshot.id)}
                  okText="确定"
                  cancelText="取消"
                >
                  <Tooltip title="删除">
                    <Button
                      type="text"
                      icon={<DeleteOutlined />}
                      className="text-red-500 hover:text-red-700"
                    />
                  </Tooltip>
                </Popconfirm>
              </Space>
            </div>
          </div>
        </List.Item>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-6">
          <Title level={2} className="text-gray-800 mb-2">
            历史版本管理
          </Title>
          <Text className="text-gray-600">
            查看、恢复和管理数据的历史版本
          </Text>
        </div>

        <Card className="glass-card">
          {historySnapshots.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="暂无历史记录"
              className="py-12"
            />
          ) : (
            <List
              dataSource={historySnapshots}
              renderItem={renderSnapshotItem}
              className="space-y-4"
            />
          )}
        </Card>

        {/* 预览模态框 */}
        <Modal
          title="数据预览"
          open={previewVisible}
          onCancel={() => setPreviewVisible(false)}
          footer={[
            <Button key="close" onClick={() => setPreviewVisible(false)}>
              关闭
            </Button>
          ]}
          width={800}
        >
          {previewData && (
            <div>
              <Row gutter={[16, 16]} className="mb-4">
                <Col span={12}>
                  <Card size="small">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {previewData.data.campaigns?.length || 0}
                      </div>
                      <div className="text-gray-600">战役数量</div>
                    </div>
                  </Card>
                </Col>
                <Col span={12}>
                  <Card size="small">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {previewData.data.campaigns?.reduce((sum, campaign) => 
                          sum + (campaign.subCampaigns?.length || 0), 0
                        ) || 0}
                      </div>
                      <div className="text-gray-600">分战役数量</div>
                    </div>
                  </Card>
                </Col>
              </Row>
              
              <div className="bg-gray-50 p-4 rounded-lg max-h-96 overflow-auto">
                <pre className="text-sm text-gray-700">
                  {JSON.stringify(previewData.data, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </Modal>
      </motion.div>
    </div>
  );
};

export default History;