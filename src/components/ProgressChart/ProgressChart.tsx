import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Campaign, SubCampaignStatus } from '../../types/campaign';

interface ProgressChartProps {
  campaigns: Campaign[];
  type: 'progress' | 'status';
}

const ProgressChart: React.FC<ProgressChartProps> = ({ campaigns, type }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 初始化图表
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;

    // 根据类型生成不同的图表配置
    let option: echarts.EChartsOption;

    if (type === 'progress') {
      // 战役完成率对比柱状图
      const progressData = campaigns.map(campaign => {
        const subCampaigns = campaign.subCampaigns || [];
        const totalProgress = subCampaigns.reduce((sum, sub) => {
          // 添加安全检查，确保timeline和progress存在
          const progress = sub.timeline?.progress || 0;
          return sum + progress;
        }, 0);
        const avgProgress = subCampaigns.length > 0 ? totalProgress / subCampaigns.length : 0;
        
        return {
          name: campaign.name,
          value: Math.round(avgProgress),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#FF6B9D' },
              { offset: 1, color: '#FFA7C4' }
            ])
          }
        };
      });

      option = {
        title: {
          text: '战役完成率对比',
          left: 'center',
          textStyle: {
            color: '#374151',
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          formatter: '{b}: {c}%'
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: progressData.map(item => item.name),
          axisLabel: {
            color: '#6B7280',
            fontSize: 12
          },
          axisLine: {
            lineStyle: {
              color: '#E5E7EB'
            }
          }
        },
        yAxis: {
          type: 'value',
          max: 100,
          axisLabel: {
            color: '#6B7280',
            fontSize: 12,
            formatter: '{value}%'
          },
          axisLine: {
            lineStyle: {
              color: '#E5E7EB'
            }
          },
          splitLine: {
            lineStyle: {
              color: '#F3F4F6'
            }
          }
        },
        series: [
          {
            name: '完成率',
            type: 'bar',
            data: progressData,
            barWidth: '60%',
            label: {
              show: true,
              position: 'top',
              formatter: '{c}%',
              color: '#374151',
              fontSize: 12,
              fontWeight: 'bold'
            },
            animationDuration: 1000,
            animationEasing: 'cubicOut'
          }
        ]
      };
    } else {
      // 项目状态分布饼图
      const allSubCampaigns = campaigns.flatMap(c => c.subCampaigns || []);
      const statusCount = {
        [SubCampaignStatus.NOT_STARTED]: 0,
        [SubCampaignStatus.IN_PROGRESS]: 0,
        [SubCampaignStatus.COMPLETED]: 0,
        [SubCampaignStatus.DELAYED]: 0
      };

      allSubCampaigns.forEach(sub => {
        statusCount[sub.status]++;
      });

      const statusData = [
        {
          name: '未开始',
          value: statusCount[SubCampaignStatus.NOT_STARTED],
          itemStyle: { color: '#9CA3AF' }
        },
        {
          name: '进行中',
          value: statusCount[SubCampaignStatus.IN_PROGRESS],
          itemStyle: { color: '#48BB78' }
        },
        {
          name: '已完成',
          value: statusCount[SubCampaignStatus.COMPLETED],
          itemStyle: { color: '#4299E1' }
        },
        {
          name: '延期',
          value: statusCount[SubCampaignStatus.DELAYED],
          itemStyle: { color: '#F56565' }
        }
      ].filter(item => item.value > 0);

      option = {
        title: {
          text: '项目状态分布',
          left: 'center',
          textStyle: {
            color: '#374151',
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
          orient: 'horizontal',
          bottom: '5%',
          left: 'center',
          textStyle: {
            color: '#6B7280',
            fontSize: 12
          }
        },
        series: [
          {
            name: '项目状态',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '18',
                fontWeight: 'bold',
                color: '#374151'
              },
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
            labelLine: {
              show: false
            },
            data: statusData,
            animationType: 'scale',
            animationEasing: 'elasticOut',
            animationDelay: function (idx: number) {
              return Math.random() * 200;
            }
          }
        ]
      };
    }

    // 设置图表配置
    chart.setOption(option, true);

    // 响应式处理
    const handleResize = () => {
      chart.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [campaigns, type]);

  // 组件卸载时销毁图表
  useEffect(() => {
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  return (
    <div 
      ref={chartRef} 
      className="w-full h-full min-h-[300px]"
      style={{ minHeight: '300px' }}
    />
  );
};

export default ProgressChart;