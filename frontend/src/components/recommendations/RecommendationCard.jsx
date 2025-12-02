import React, { useState } from 'react';
import { recommendations } from '../../services/api';

const RecommendationCard = ({ recommendation, onUpdate, compact = false }) => {
  const [loading, setLoading] = useState(false);

  const getTypeIcon = (type) => {
    const icons = {
      workout: '💪',
      meal: '🍽️',
      wellness: '🧘',
      goal: '🎯'
    };
    return icons[type] || '💡';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-green-100 text-green-700'
    };
    return colors[priority] || 'bg-gray-100 text-gray-700';
  };

  const handleStatusUpdate = async (status) => {
    setLoading(true);
    try {
      await recommendations.updateStatus(recommendation._id, { status });
      onUpdate && onUpdate();
    } catch (error) {
      console.error('Update recommendation error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`bg-white rounded-lg border shadow-sm ${compact ? 'p-4' : 'p-6'}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getTypeIcon(recommendation.type)}</span>
          <div>
            <h3 className={`font-semibold text-gray-900 ${compact ? 'text-sm' : 'text-lg'}`}>
              {recommendation.title}
            </h3>
            <p className={`text-gray-600 ${compact ? 'text-xs' : 'text-sm'} mt-1`}>
              {recommendation.description}
            </p>
            {recommendation.reasoning && !compact && (
              <p className="text-xs text-gray-500 mt-2 italic">
                Why: {recommendation.reasoning}
              </p>
            )}
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
          {recommendation.priority}
        </span>
      </div>

      {recommendation.status === 'pending' && (
        <div className={`flex space-x-2 ${compact ? 'mt-3' : 'mt-4'}`}>
          <button
            onClick={() => handleStatusUpdate('accepted')}
            disabled={loading}
            className="px-3 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 transition"
          >
            Accept
          </button>
          <button
            onClick={() => handleStatusUpdate('dismissed')}
            disabled={loading}
            className="px-3 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600 transition"
          >
            Dismiss
          </button>
        </div>
      )}

      {recommendation.status !== 'pending' && (
        <div className={`${compact ? 'mt-3' : 'mt-4'}`}>
          <span className={`text-xs px-2 py-1 rounded-full ${
            recommendation.status === 'accepted' ? 'bg-green-100 text-green-700' :
            recommendation.status === 'completed' ? 'bg-blue-100 text-blue-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {recommendation.status.charAt(0).toUpperCase() + recommendation.status.slice(1)}
          </span>
        </div>
      )}
    </div>
  );
};

export default RecommendationCard;
