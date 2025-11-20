import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Card, 
  Table, 
  Button, 
  Modal, 
  Form, 
  Input, 
  InputNumber,
  Select, 
  DatePicker, 
  Progress, 
  Tag, 
  Space, 
  Tooltip,
  message,
  Popconfirm,
  Row,
  Col,
  Statistic
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  ArrowLeftOutlined,
  CalendarOutlined,
  TeamOutlined,
  TrophyOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import { useCampaignData } from '../../hooks';
import { SubCampaign, SubCampaignStatus, SubCampaignFormData } from '../../types/campaign';

const { Option } = Select;
const { TextArea } = Input;

const CampaignDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { campaigns, loading, updateSubCampaign, addSubCampaign, deleteSubCampaign } = useCampaignData();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingSubCampaign, setEditingSubCampaign] = useState<SubCampaign | null>(null);
  const [form] = Form.useForm();

  const campaign = campaigns.find(c => c.id === id);

  useEffect(() => {
    // 只有在数据加载完成且确实找不到战役时才显示错误
    if (!loading && !campaign) {
      message.error('战役不存在');
      navigate('/');
    }
  }, [campaign, loading, navigate]);

  // 如果正在加载或者找不到战役，显示加载状态
  if (loading || !campaign) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">加载中...</div>
      </div>
    );
  }

  const handleAddSubCampaign = () => {
    setEditingSubCampaign(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditSubCampaign = (subCampaign: SubCampaign) => {
    setEditingSubCampaign(subCampaign);
    form.setFieldsValue({
      name: subCampaign.name,
      description: subCampaign.description,
      status: subCampaign.status,
      startDate: dayjs(subCampaign.timeline.startDate),
      endDate: dayjs(subCampaign.timeline.endDate),
      progress: subCampaign.timeline.progress,
      responsible: subCampaign.responsible
    });
    setIsModalVisible(true);
  };

  const handleDeleteSubCampaign = (subCampaignId: string) => {
    deleteSubCampaign(campaign.id, subCampaignId);
    message.success('分战役删除成功');
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const currentTime = new Date().toISOString();
      
      // 构造完整的SubCampaign对象
      const subCampaignData = {
        name: values.name,
        description: values.description,
        phaseGoal: values.description, // 暂时使用描述作为阶段目标
        annualGoal: values.description, // 暂时使用描述作为年度目标
        leader: values.responsible,
        responsible: values.responsible,
        keyProject: values.name, // 暂时使用名称作为关键项目
        collaboration: '待定', // 默认值
        quarterlyKPI: {
          Q1: '待定',
          Q2: '待定', 
          Q3: '待定',
          Q4: '待定'
        },
        timeline: {
          startDate: values.startDate.format('YYYY-MM-DD'),
          endDate: values.endDate.format('YYYY-MM-DD'),
          progress: values.progress
        },
        status: values.status,
        createdAt: editingSubCampaign ? editingSubCampaign.createdAt : currentTime,
        updatedAt: currentTime
      };

      if (editingSubCampaign) {
        updateSubCampaign(campaign.id, editingSubCampaign.id, subCampaignData);
        message.success('分战役更新成功');
      } else {
        addSubCampaign(campaign.id, subCampaignData);
        message.success('分战役添加成功');
      }

      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const getStatusColor = (status: SubCampaignStatus) => {
    switch (status) {
      case SubCampaignStatus.NOT_STARTED:
        return 'default';
      case SubCampaignStatus.IN_PROGRESS:
        return 'processing';
      case SubCampaignStatus.COMPLETED:
        return 'success';
      case SubCampaignStatus.DELAYED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: SubCampaignStatus) => {
    switch (status) {
      case SubCampaignStatus.NOT_STARTED:
        return '未开始';
      case SubCampaignStatus.IN_PROGRESS:
        return '进行中';
      case SubCampaignStatus.COMPLETED:
        return '已完成';
      case SubCampaignStatus.DELAYED:
        return '延期';
      default:
        return '未知';
    }
  };

  const columns = [
    {
      title: '分战役名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text: string) => (
        <span className="font-medium text-gray-800">{text}</span>
      )
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: {
        showTitle: false,
      },
      render: (text: string) => (
        <Tooltip placement="topLeft" title={text}>
          <span className="text-gray-600">{text}</span>
        </Tooltip>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: SubCampaignStatus) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      )
    },
    {
      title: '进度',
      dataIndex: ['timeline', 'progress'],
      key: 'progress',
      width: 120,
      render: (progress: number) => (
        <Progress 
          percent={progress} 
          size="small" 
          strokeColor={{
            '0%': '#FF6B9D',
            '100%': '#4299E1',
          }}
        />
      )
    },
    {
      title: '开始时间',
      dataIndex: ['timeline', 'startDate'],
      key: 'startDate',
      width: 120,
      render: (date: string) => (
        <span className="text-gray-600">{dayjs(date).format('MM-DD')}</span>
      )
    },
    {
      title: '结束时间',
      dataIndex: ['timeline', 'endDate'],
      key: 'endDate',
      width: 120,
      render: (date: string) => (
        <span className="text-gray-600">{dayjs(date).format('MM-DD')}</span>
      )
    },
    {
      title: '负责人',
      dataIndex: 'responsible',
      key: 'responsible',
      width: 100,
      render: (responsible: string) => (
        <span className="text-gray-700">{responsible}</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_: any, record: SubCampaign) => (
        <Space size="small">
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => handleEditSubCampaign(record)}
              className="text-blue-500 hover:text-blue-700"
            />
          </Tooltip>
          <Popconfirm
            title="确定删除这个分战役吗？"
            onConfirm={() => handleDeleteSubCampaign(record.id)}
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
      )
    }
  ];

  // 计算统计数据
  const subCampaigns = campaign.subCampaigns || [];
  const totalSubCampaigns = subCampaigns.length;
  const completedSubCampaigns = subCampaigns.filter(sub => sub.status === SubCampaignStatus.COMPLETED).length;
  const inProgressSubCampaigns = subCampaigns.filter(sub => sub.status === SubCampaignStatus.IN_PROGRESS).length;
  const delayedSubCampaigns = subCampaigns.filter(sub => sub.status === SubCampaignStatus.DELAYED).length;
  const avgProgress = totalSubCampaigns > 0 
    ? Math.round(subCampaigns.reduce((sum, sub) => {
        // 添加安全检查，确保timeline和progress存在
        const progress = sub.timeline?.progress || 0;
        return sum + progress;
      }, 0) / totalSubCampaigns)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* 页面头部 */}
        <div className="mb-6">
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/')}
            className="mb-4"
          >
            返回首页
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {campaign.name}
              </h1>
              <p className="text-gray-600">{campaign.description}</p>
            </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddSubCampaign}
              className="bg-gradient-to-r from-blue-500 to-purple-600 border-none"
            >
              添加分战役
            </Button>
          </div>
        </div>

        {/* 统计卡片 */}
        <Row gutter={[16, 16]} className="mb-6">
          <Col xs={24} sm={12} md={6}>
            <Card className="glass-card">
              <Statistic
                title="总分战役数"
                value={totalSubCampaigns}
                prefix={<TrophyOutlined className="text-blue-500" />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="glass-card">
              <Statistic
                title="已完成"
                value={completedSubCampaigns}
                prefix={<TeamOutlined className="text-green-500" />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="glass-card">
              <Statistic
                title="进行中"
                value={inProgressSubCampaigns}
                prefix={<ClockCircleOutlined className="text-orange-500" />}
                valueStyle={{ color: '#fa8c16' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className="glass-card">
              <Statistic
                title="平均进度"
                value={avgProgress}
                suffix="%"
                prefix={<CalendarOutlined className="text-purple-500" />}
                valueStyle={{ color: '#722ed1' }}
              />
            </Card>
          </Col>
        </Row>

        {/* 分战役表格 */}
        <Card className="glass-card">
          <Table
            columns={columns}
            dataSource={subCampaigns}
            rowKey="id"
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `第 ${range[0]}-${range[1]} 条，共 ${total} 条记录`
            }}
            scroll={{ x: 1000 }}
            className="custom-table"
          />
        </Card>

        {/* 添加/编辑分战役模态框 */}
        <Modal
          title={editingSubCampaign ? '编辑分战役' : '添加分战役'}
          open={isModalVisible}
          onOk={handleModalOk}
          onCancel={handleModalCancel}
          width={600}
          okText="确定"
          cancelText="取消"
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              status: SubCampaignStatus.NOT_STARTED,
              progress: 0
            }}
          >
            <Form.Item
              name="name"
              label="分战役名称"
              rules={[{ required: true, message: '请输入分战役名称' }]}
            >
              <Input placeholder="请输入分战役名称" />
            </Form.Item>

            <Form.Item
              name="description"
              label="描述"
              rules={[{ required: true, message: '请输入描述' }]}
            >
              <TextArea rows={3} placeholder="请输入分战役描述" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="status"
                  label="状态"
                  rules={[{ required: true, message: '请选择状态' }]}
                >
                  <Select placeholder="请选择状态">
                    <Option value={SubCampaignStatus.NOT_STARTED}>未开始</Option>
                    <Option value={SubCampaignStatus.IN_PROGRESS}>进行中</Option>
                    <Option value={SubCampaignStatus.COMPLETED}>已完成</Option>
                    <Option value={SubCampaignStatus.DELAYED}>延期</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="progress"
                  label="进度 (%)"
                  rules={[
                    { required: true, message: '请输入进度' },
                    { type: 'number', min: 0, max: 100, message: '进度必须在0-100之间' }
                  ]}
                >
                  <InputNumber min={0} max={100} precision={0} className="w-full" placeholder="0-100" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="startDate"
                  label="开始时间"
                  rules={[{ required: true, message: '请选择开始时间' }]}
                >
                  <DatePicker className="w-full" placeholder="选择开始时间" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="endDate"
                  label="结束时间"
                  rules={[{ required: true, message: '请选择结束时间' }]}
                >
                  <DatePicker className="w-full" placeholder="选择结束时间" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="responsible"
              label="负责人"
              rules={[{ required: true, message: '请输入负责人' }]}
            >
              <Input placeholder="请输入负责人姓名" />
            </Form.Item>
          </Form>
        </Modal>
      </motion.div>
    </div>
  );
};

export default CampaignDetail;