import React, { useState, useEffect } from 'react';
import { recommendations } from '../../services/api';
import RecommendationCard from './RecommendationCard';

const RecommendationList = ({ filters }) => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [filters]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const response = await recommendations.getAll(filters);
      setRecs(response.data.recommendations || []);
    } catch (error) {
      console.error('Fetch recommendations error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (recs.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No recommendations found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {recs.map((rec) => (
        <RecommendationCard
          key={rec._id}
          recommendation={rec}
          onUpdate={fetchRecommendations}
        />
      ))}
    </div>
  );
};

export default RecommendationList;
