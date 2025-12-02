import React from 'react';
import { Link } from 'react-router-dom';

const MealPlanCard = ({ mealPlan, onRate, onDelete }) => {
  const getDietColor = (dietType) => {
    const colors = {
      vegetarian: 'bg-green-100 text-green-700',
      vegan: 'bg-green-200 text-green-800',
      keto: 'bg-purple-100 text-purple-700',
      paleo: 'bg-orange-100 text-orange-700',
      mediterranean: 'bg-blue-100 text-blue-700',
      none: 'bg-gray-100 text-gray-700'
    };
    return colors[dietType] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{mealPlan.name}</h3>
          <p className="text-sm text-gray-600">
            {new Date(mealPlan.date).toLocaleDateString()} • {mealPlan.meals?.length || 0} meals
          </p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDietColor(mealPlan.dietType)}`}>
          {mealPlan.dietType === 'none' ? 'Standard' : mealPlan.dietType}
        </span>
      </div>

      {mealPlan.totalNutrition && (
        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div>
            <div className="text-lg font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.calories)}</div>
            <div className="text-xs text-gray-600">Calories</div>
          </div>
          <div>
            <div className="text-lg font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.protein || 0)}g</div>
            <div className="text-xs text-gray-600">Protein</div>
          </div>
          <div>
            <div className="text-lg font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.carbs || 0)}g</div>
            <div className="text-xs text-gray-600">Carbs</div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <Link
          to={`/meal-plans/${mealPlan._id}`}
          className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition"
        >
          View Details
        </Link>
        
        <div className="flex space-x-2">
          {!mealPlan.rating && (
            <button
              onClick={() => onRate(mealPlan._id)}
              className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600 transition"
            >
              Rate
            </button>
          )}
          <button
            onClick={() => onDelete(mealPlan._id)}
            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>

      {mealPlan.rating && (
        <div className="mt-3 p-2 bg-yellow-50 rounded">
          <p className="text-sm text-yellow-700">
            ⭐ Rated {mealPlan.rating}/5
          </p>
        </div>
      )}
    </div>
  );
};

export default MealPlanCard;
