import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { campaigns } from '../lib/api';
import { FaArrowLeft, FaArrowDown, FaFilter } from 'react-icons/fa';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
// import { toast } from 'react-hot-toast'; // Uncomment if using toast notifications

const STATS = [
  {
    name: 'Total Customers',
    value: '0',
    icon: 'FaUsers',
    color: 'bg-blue-500',
  },
  {
    name: 'Messages Sent',
    value: '0',
    icon: 'FaEnvelope',
    color: 'bg-green-500',
  },
  {
    name: 'Delivered',
    value: '0',
    icon: 'FaCheckCircle',
    color: 'bg-purple-500',
  },
  {
    name: 'Failed',
    value: '0',
    icon: 'FaTimesCircle',
    color: 'bg-red-500',
  },
  {
    name: 'Pending',
    value: '0',
    icon: 'FaClock',
    color: 'bg-yellow-500',
  },
  {
    name: 'Response Rate',
    value: '0%',
    icon: 'FaChartBar',
    color: 'bg-indigo-500',
  },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const mockEngagementData = [
  { name: 'Opened', value: 400 },
  { name: 'Clicked', value: 300 },
  { name: 'Replied', value: 200 },
  { name: 'Converted', value: 100 },
  { name: 'Unsubscribed', value: 50 },
];

const mockTimelineData = [
  { date: '2024-03-01', sent: 100, delivered: 95, failed: 5 },
  { date: '2024-03-02', sent: 150, delivered: 140, failed: 10 },
  { date: '2024-03-03', sent: 200, delivered: 190, failed: 10 },
  { date: '2024-03-04', sent: 180, delivered: 175, failed: 5 },
  { date: '2024-03-05', sent: 220, delivered: 210, failed: 10 },
];

export default function CampaignAnalytics() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [eventType, setEventType] = useState('all');

  useEffect(() => {
    fetchCampaign();
    // eslint-disable-next-line
  }, [id]);

  const fetchCampaign = async () => {
    try {
      const response = await campaigns.getById(id);
      setCampaign(response.data);
    } catch (error) {
      // toast && toast.error('Failed to fetch campaign analytics');
      alert('Failed to fetch campaign analytics');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    const headers = ['Date', 'Event', 'Status', 'Details'];
    const rows = [
      ['2024-03-01', 'Campaign Created', 'Completed', 'Campaign was created'],
      ['2024-03-02', 'Messages Sent', 'Completed', '100 messages sent'],
      ['2024-03-03', 'Delivery Update', 'In Progress', '95% delivered'],
    ];
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `campaign-analytics-${campaign?._id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Campaign not found</h3>
        <p className="mt-2 text-sm text-gray-500">
          The campaign you're looking for doesn't exist or has been deleted.
        </p>
        <div className="mt-6">
          <Link
            to="/dashboard/campaigns"
            className="btn-primary inline-flex items-center"
          >
            {/* <FaArrowLeft className="h-4 w-4 mr-1" /> */}
            <span className="h-4 w-4 mr-1">←</span>
            Back to Campaigns
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <Link
          to={`/dashboard/campaigns/${campaign._id}`}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          {/* <FaArrowLeft className="h-4 w-4 mr-1" /> */}
          <span className="h-4 w-4 mr-1">←</span>
          Back to Campaign Details
        </Link>
        <button
          onClick={handleExport}
          className="btn-secondary inline-flex items-center"
        >
          {/* <FaDownload className="h-4 w-4 mr-1" /> */}
          <span className="h-4 w-4 mr-1">⬇️</span>
          Export Data
        </button>
      </div>
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div>
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              {campaign.name} - Analytics
            </h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              <p>{campaign.description}</p>
            </div>
          </div>
          <div className="mt-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.name}
                  className={`relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6 ${stat.color}`}
                >
                  <dt>
                    <div className={`absolute rounded-md p-3 ${stat.color}`} />
                    <p className="ml-16 truncate text-sm font-medium text-gray-500">
                      {stat.name}
                    </p>
                  </dt>
                  <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
                    <p className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </p>
                  </dd>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <h4 className="text-md font-medium text-gray-900 mb-2">Engagement Breakdown</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockEngagementData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    {mockEngagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="mt-8">
            <h4 className="text-md font-medium text-gray-900 mb-2">Timeline</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTimelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sent" stroke="#8884d8" />
                  <Line type="monotone" dataKey="delivered" stroke="#82ca9d" />
                  <Line type="monotone" dataKey="failed" stroke="#ff7300" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 