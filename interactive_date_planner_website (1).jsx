import React from 'react';
import { Heart, MapPin, Music, Calendar, Pizza, Sparkles } from 'lucide-react';

export default function DatePlannerWebsite() {
  const [step, setStep] = React.useState(1);
  const [answers, setAnswers] = React.useState({
    nickname: "",
    mood: "",
    favoriteFood: "",
    dreamPlace: "",
    activity: "",
    schedule: "",
    song: "",
    yes: false,
  });

  const handleChange = (field, value) => {
    setAnswers({ ...answers, [field]: value });
  };

  const downloadPlan = () => {
    const content = `💌 DATE PLANNER RESPONSE 💌\n\nName: ${answers.nickname}\nMood: ${answers.mood}\nFavorite Food: ${answers.favoriteFood}\nDream Place: ${answers.dreamPlace}\nActivity: ${answers.activity}\nPreferred Schedule: ${answers.schedule}\nFavorite Song/Vibe: ${answers.song}\n\nShe said YES ❤️`;

    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'date-planner-response.txt';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-red-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl overflow-hidden border border-pink-200">
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-8 text-center">
          <h1 className="text-5xl font-bold mb-3">💖 Interactive Date Planner 💖</h1>
          <p className="text-lg opacity-90">A fun little interview before our perfect date ✨</p>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-3xl font-bold text-pink-600">👋 First Things First</h2>
              <div>
                <label className="font-semibold text-gray-700">What should I call you?</label>
                <input
                  type="text"
                  placeholder="Your cute nickname"
                  className="w-full mt-2 p-4 rounded-2xl border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  onChange={(e) => handleChange('nickname', e.target.value)}
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700">🌸 What's your mood today?</label>
                <select
                  className="w-full mt-2 p-4 rounded-2xl border border-pink-300"
                  onChange={(e) => handleChange('mood', e.target.value)}
                >
                  <option>Select one</option>
                  <option>Happy 😊</option>
                  <option>Sleepy 😴</option>
                  <option>Excited 🤩</option>
                  <option>Shy 🙈</option>
                  <option>Stressed 😵</option>
                </select>
              </div>

              <button
                onClick={() => setStep(2)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl text-lg font-bold transition"
              >
                Continue ➜
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-rose-600">🍜 Date Preferences</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-pink-50 p-5 rounded-3xl">
                  <h3 className="font-bold text-xl mb-2">🍔 Favorite Food</h3>
                  <input
                    type="text"
                    placeholder="Pizza, ramen, coffee..."
                    className="w-full p-3 rounded-xl border"
                    onChange={(e) => handleChange('favoriteFood', e.target.value)}
                  />
                </div>

                <div className="bg-rose-50 p-5 rounded-3xl">
                  <h3 className="font-bold text-xl mb-2">📍 Dream Date Place</h3>
                  <input
                    type="text"
                    placeholder="Beach, café, arcade..."
                    className="w-full p-3 rounded-xl border"
                    onChange={(e) => handleChange('dreamPlace', e.target.value)}
                  />
                </div>
              </div>

              <div className="bg-red-50 p-5 rounded-3xl">
                <h3 className="font-bold text-xl mb-2">🎡 What do you want to do?</h3>
                <textarea
                  rows="4"
                  placeholder="Movies, karaoke, museum, gaming, long walks..."
                  className="w-full p-3 rounded-xl border"
                  onChange={(e) => handleChange('activity', e.target.value)}
                />
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="bg-gray-300 hover:bg-gray-400 px-6 py-3 rounded-2xl font-semibold"
                >
                  ⬅ Back
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-2xl font-bold"
                >
                  Next ➜
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-red-500">🗓 Final Questions</h2>

              <div className="bg-pink-50 p-5 rounded-3xl">
                <h3 className="font-bold text-xl mb-2">📅 Your Free Schedule</h3>
                <input
                  type="text"
                  placeholder="Friday night? Sunday afternoon?"
                  className="w-full p-3 rounded-xl border"
                  onChange={(e) => handleChange('schedule', e.target.value)}
                />
              </div>

              <div className="bg-rose-50 p-5 rounded-3xl">
                <h3 className="font-bold text-xl mb-2">🎵 Favorite Music/Vibe</h3>
                <input
                  type="text"
                  placeholder="Taylor Swift, chill songs, R&B..."
                  className="w-full p-3 rounded-xl border"
                  onChange={(e) => handleChange('song', e.target.value)}
                />
              </div>

              <div className="bg-gradient-to-r from-pink-500 to-red-400 p-8 rounded-3xl text-white text-center shadow-xl">
                <h2 className="text-4xl font-bold mb-4">💌 Final Question 💌</h2>
                <p className="text-xl mb-6">Would you like to go on a date with me?</p>

                <div className="flex justify-center gap-6">
                  <button
                    onClick={() => {
                      handleChange('yes', true);
                      downloadPlan();
                    }}
                    className="bg-white text-pink-600 px-8 py-4 rounded-2xl font-bold text-xl hover:scale-105 transition"
                  >
                    YES ❤️
                  </button>

                  <button
                    className="bg-black/20 px-8 py-4 rounded-2xl font-bold text-xl hover:bg-black/30 transition"
                    onMouseOver={(e) => {
                      e.target.style.transform = `translate(${Math.random() * 120 - 60}px, ${Math.random() * 80 - 40}px)`;
                    }}
                  >
                    NO 😭
                  </button>
                </div>
              </div>

              <div className="text-center text-gray-500 pt-4">
                If she says yes, the file downloads automatically and she can send it back to you 💖
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
