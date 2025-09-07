import React, { useState, useEffect } from 'react';
import { campaigns } from '../lib/api';
// import { toast } from 'react-hot-toast'; // Uncomment if using toast notifications
import { Link } from 'react-router-dom';
// import { FaEye, FaPencilAlt, FaTrash, FaPlus } from 'react-icons/fa'; // Example icons

const STATUS_COLORS = {
  draft: 'bg-gray-100 text-gray-800',
  scheduled: 'bg-blue-100 text-blue-800',
  active: 'bg-green-100 text-green-800',
  completed: 'bg-purple-100 text-purple-800',
  failed: 'bg-red-100 text-red-800',
};

export default function Campaigns() {
  const [campaignsList, setCampaignsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await campaigns.getAll();
      const sortedCampaigns = response.data.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setCampaignsList(sortedCampaigns);
    } catch (error) {
      // toast && toast.error('Failed to fetch campaigns');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) {
      return;
    }
    try {
      await campaigns.delete(id);
      // toast && toast.success('Campaign deleted successfully');
      setCampaignsList(campaignsList.filter(campaign => campaign._id !== id));
    } catch (error) {
      // toast && toast.error('Failed to delete campaign');
    }
  };

  const getSegmentName = (segment) => {
    if (!segment) return 'Unknown Segment';
    if (typeof segment === 'string') return segment;
    return segment.name;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all your marketing campaigns including their status, delivery stats, and audience size.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <Link
            to="/dashboard/campaigns/new"
            className="btn-primary inline-flex items-center"
          >
            {/* <FaPlus className="h-5 w-5 mr-2" /> */}
            <span className="h-5 w-5 mr-2">+</span>
            Create Campaign
          </Link>
        </div>
      </div>
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                      Name
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Segment
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Audience Size
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Sent
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Failed
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Created
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {campaignsList.map((campaign) => (
                    <tr key={campaign._id}>
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        {campaign.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {getSegmentName(campaign.segment)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[campaign.status]}`}>
                          {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {campaign.stats?.totalAudience || 0}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {campaign.stats?.sent || 0}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {campaign.stats?.failed || 0}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {new Date(campaign.createdAt).toLocaleDateString()}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/dashboard/campaigns/${campaign._id}`}
                            className="text-primary-600 hover:text-primary-900"
                            title="View Campaign"
                          >
                            {/* <FaEye className="h-5 w-5" /> */}
                            <span className="h-5 w-5">👁️</span>
                          </Link>
                          <Link
                            to={`/dashboard/campaigns/${campaign._id}/edit`}
                            className="text-primary-600 hover:text-primary-900"
                            title="Edit Campaign"
                          >
                            {/* <FaPencilAlt className="h-5 w-5" /> */}
                            <span className="h-5 w-5">✏️</span>
                          </Link>
                          <button
                            onClick={() => handleDelete(campaign._id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete Campaign"
                          >
                            {/* <FaTrash className="h-5 w-5" /> */}
                            <span className="h-5 w-5">🗑️</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {campaignsList.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-4 text-sm text-gray-500 text-center"
                      >
                        No campaigns found. Create your first campaign to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 