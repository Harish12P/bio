import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ProfileForm() {
  const { user, updateUserProfile } = useAuth();
  const [form, setForm] = useState({
    displayName: '',
    profile: {
      firstName: '',
      lastName: '',
      age: '',
      gender: '',
      heightCm: '',
      weightKg: '',
      activityLevel: '',
      preferences: {
        diet: 'none'
      }
    },
    goals: []
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (user) {
      setForm({
        displayName: user.displayName || '',
        profile: {
          firstName: user.profile?.firstName || '',
          lastName: user.profile?.lastName || '',
          age: user.profile?.age || '',
          gender: user.profile?.gender || '',
          heightCm: user.profile?.heightCm || '',
          weightKg: user.profile?.weightKg || '',
          activityLevel: user.profile?.activityLevel || 'sedentary',
          preferences: {
            diet: user.profile?.preferences?.diet || 'none'
          }
        },
        goals: user.goals || []
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'displayName') {
      setForm(prev => ({ ...prev, displayName: value }));
    } else if (name === 'diet') {
      setForm(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          preferences: { ...prev.profile.preferences, diet: value }
        }
      }));
    } else {
      setForm(prev => ({
        ...prev,
        profile: { ...prev.profile, [name]: value }
      }));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const result = await updateUserProfile(form);
      if (result.success) {
        setMsg('Profile saved successfully');
      } else {
        setMsg(result.message || 'Save failed');
      }
    } catch (err) {
      setMsg(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='pt-24'>
      <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-xl font-mono mb-4">Your Health Profile</h2>
        {msg && <div className={`mb-3 ${msg.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>{msg}</div>}
        <form onSubmit={handleSave} className="grid grid-cols-1 gap-4">
          <input 
            name="displayName" 
            value={form.displayName} 
            onChange={handleChange} 
            placeholder="Display name" 
            className="p-2 border rounded" 
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              name="firstName" 
              value={form.profile.firstName} 
              onChange={handleChange} 
              placeholder="First name" 
              className="p-2 border rounded" 
            />
            <input 
              name="lastName" 
              value={form.profile.lastName} 
              onChange={handleChange} 
              placeholder="Last name" 
              className="p-2 border rounded" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input 
              name="age" 
              type="number" 
              value={form.profile.age} 
              onChange={handleChange} 
              placeholder="Age" 
              className="p-2 border rounded" 
            />
            <select name="gender" value={form.profile.gender} onChange={handleChange} className="p-2 border rounded">
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input 
              name="heightCm" 
              type="number" 
              value={form.profile.heightCm} 
              onChange={handleChange} 
              placeholder="Height (cm)" 
              className="p-2 border rounded" 
            />
            <input 
              name="weightKg" 
              type="number" 
              value={form.profile.weightKg} 
              onChange={handleChange} 
              placeholder="Weight (kg)" 
              className="p-2 border rounded" 
            />
          </div>
          <select name="activityLevel" value={form.profile.activityLevel} onChange={handleChange} className="p-2 border rounded">
            <option value="sedentary">Sedentary</option>
            <option value="light">Lightly Active</option>
            <option value="moderate">Moderately Active</option>
            <option value="active">Very Active</option>
            <option value="very_active">Extremely Active</option>
          </select>
          <select name="diet" value={form.profile.preferences.diet} onChange={handleChange} className="p-2 border rounded">
            <option value="none">No specific diet</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="keto">Keto</option>
            <option value="paleo">Paleo</option>
            <option value="mediterranean">Mediterranean</option>
          </select>
          <button disabled={loading} className="bg-emerald-600 text-white py-2 rounded">
            {loading ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
