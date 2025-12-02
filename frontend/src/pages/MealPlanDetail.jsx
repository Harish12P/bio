import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mealPlans } from '../services/api';

export default function MealPlanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMealPlan();
  }, [id]);

  const fetchMealPlan = async () => {
    try {
      const response = await mealPlans.getById(id);
      setMealPlan(response.data.mealPlan);
    } catch (error) {
      console.error('Fetch meal plan error:', error);
      navigate('/meal-plans');
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async () => {
    const rating = prompt('Rate this meal plan (1-5):');
    if (rating && rating >= 1 && rating <= 5) {
      try {
        await mealPlans.rate(id, { rating: Number(rating) });
        fetchMealPlan();
      } catch (error) {
        console.error('Rate meal plan error:', error);
        alert('Failed to rate meal plan');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 pt-24 px-4">
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      </div>
    );
  }

  if (!mealPlan) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 pt-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-emerald-700">{mealPlan.name}</h1>
              <p className="text-gray-600 mt-2">
                {new Date(mealPlan.date).toLocaleDateString()} • {mealPlan.dietType || 'Standard'} Diet
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/meal-plans')}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                ← Back
              </button>
              {!mealPlan.rating && (
                <button
                  onClick={handleRate}
                  className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Rate Plan
                </button>
              )}
            </div>
          </div>

          {mealPlan.rating && (
            <div className="mb-6 p-4 bg-yellow-50 rounded">
              <p className="text-yellow-700">⭐ Rated {mealPlan.rating}/5</p>
            </div>
          )}

          {/* Nutrition Summary */}
          {mealPlan.totalNutrition && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.calories)}</div>
                <div className="text-sm text-gray-600">Calories</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.protein || 0)}g</div>
                <div className="text-sm text-gray-600">Protein</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.carbs || 0)}g</div>
                <div className="text-sm text-gray-600">Carbs</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-emerald-600">{Math.round(mealPlan.totalNutrition.fat || 0)}g</div>
                <div className="text-sm text-gray-600">Fat</div>
              </div>
            </div>
          )}

          <h2 className="text-2xl font-semibold mb-4">Meals</h2>
          <div className="space-y-6">
            {mealPlan.meals?.map((meal, index) => (
              <div key={index} className="border rounded p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-lg capitalize">{meal.type}: {meal.name}</h3>
                  <div className="text-sm text-gray-600">
                    {meal.prepTime && `Prep: ${meal.prepTime}min`}
                    {meal.cookTime && ` • Cook: ${meal.cookTime}min`}
                  </div>
                </div>
                
                {meal.totalNutrition && (
                  <div className="grid grid-cols-4 gap-2 mb-3 text-center text-sm">
                    <div><strong>{Math.round(meal.totalNutrition.calories)}</strong><br/>Cal</div>
                    <div><strong>{Math.round(meal.totalNutrition.protein || 0)}g</strong><br/>Protein</div>
                    <div><strong>{Math.round(meal.totalNutrition.carbs || 0)}g</strong><br/>Carbs</div>
                    <div><strong>{Math.round(meal.totalNutrition.fat || 0)}g</strong><br/>Fat</div>
                  </div>
                )}

                <h4 className="font-medium mb-2">Ingredients:</h4>
                <div className="space-y-1">
                  {meal.items?.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between text-sm">
                      <span>{item.name} ({item.quantity} {item.unit})</span>
                      <span className="text-gray-600">{Math.round(item.nutrition?.calories || 0)} cal</span>
                    </div>
                  ))}
                </div>

                {meal.recipe && (
                  <div className="mt-3">
                    <h5 className="font-medium">Instructions:</h5>
                    <p className="text-sm text-gray-600 mt-1">{meal.recipe}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
