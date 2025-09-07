import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customers } from '../lib/api';
// import { toast } from 'react-hot-toast'; // Uncomment if using toast notifications

export default function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transactionAmount, setTransactionAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTransaction = async (e) => {
    e.preventDefault();
    if (!transactionAmount || isNaN(Number(transactionAmount)) || Number(transactionAmount) <= 0) {
      // toast && toast.error('Please enter a valid amount');
      alert('Please enter a valid amount');
      return;
    }
    setIsSubmitting(true);
    try {
      await customers.recordTransaction(id, Number(transactionAmount));
      // toast && toast.success('Transaction recorded successfully');
      setTransactionAmount('');
      // Optionally refresh or navigate
      // window.location.reload();
    } catch (error) {
      // toast && toast.error('Failed to record transaction');
      alert('Failed to record transaction');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Record Transaction</h2>
        <form onSubmit={handleTransaction} className="space-y-4">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
              Amount
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                name="amount"
                id="amount"
                step="0.01"
                min="0"
                value={transactionAmount}
                onChange={(e) => setTransactionAmount(e.target.value)}
                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                placeholder="0.00"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {isSubmitting ? 'Recording...' : 'Record Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
} 