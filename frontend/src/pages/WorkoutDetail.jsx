import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { workouts } from '../services/api';

export default function WorkoutDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkout();
  }, [id]);

  const fetchWorkout = async () => {
    try {
      const response = await workouts.getById(id);
      setWorkout(response.data.workout);
    } catch (error) {
      console.error('Fetch workout error:', error);
      navigate('/workouts');
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    try {
      await workouts.complete(id, { rating: 5 });
      fetchWorkout();
    } catch (error) {
      console.error('Complete workout error:', error);
      alert('Failed to complete workout');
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

  if (!workout) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 pt-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-emerald-700">{workout.name}</h1>
              <p className="text-gray-600 mt-2">
                {workout.type} • {workout.difficulty} • {workout.duration} minutes
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/workouts')}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                ← Back
              </button>
              {!workout.completedAt && (
                <button
                  onClick={handleComplete}
                  className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                >
                  Complete Workout
                </button>
              )}
            </div>
          </div>

          {workout.completedAt && (
            <div className="mb-6 p-4 bg-green-50 rounded">
              <p className="text-green-700">
                ✅ Completed on {new Date(workout.completedAt).toLocaleDateString()}
                {workout.rating && ` • Rated ${workout.rating}/5 ⭐`}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold text-emerald-600">{workout.exercises?.length || 0}</div>
              <div className="text-sm text-gray-600">Exercises</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold text-emerald-600">{workout.duration}</div>
              <div className="text-sm text-gray-600">Minutes</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded">
              <div className="text-2xl font-bold text-emerald-600">{workout.estimatedCalories || 'N/A'}</div>
              <div className="text-sm text-gray-600">Est. Calories</div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-4">Exercises</h2>
          <div className="space-y-4">
            {workout.exercises?.map((exercise, index) => (
              <div key={index} className="border rounded p-4">
                <h3 className="font-semibold text-lg">{exercise.name}</h3>
                <div className="text-gray-600 mt-2 space-x-4">
                  {exercise.sets && <span>Sets: {exercise.sets}</span>}
                  {exercise.reps && <span>Reps: {exercise.reps}</span>}
                  {exercise.duration && <span>Duration: {exercise.duration} min</span>}
                  {exercise.weight && <span>Weight: {exercise.weight} kg</span>}
                </div>
                {exercise.instructions && (
                  <p className="text-sm text-gray-600 mt-2">{exercise.instructions}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
