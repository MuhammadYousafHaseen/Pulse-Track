"use client";

import { useState } from "react";

type WaterResult = {
  liters: number;
  milliliters: number;
  glasses: number;
};

export default function WaterIntakeCalculator() {
  const [weightKg, setWeightKg] = useState("70");
  const [workoutMins, setWorkoutMins] = useState("45");
  const [result, setResult] = useState<WaterResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const w = Number(weightKg);
    const mins = Number(workoutMins);

    if (!w || w < 25 || w > 250 || mins < 0 || mins > 360) {
      setResult(null);
      setError("Enter valid values (weight: 25–250 kg, workout: 0–360 min).");
      return;
    }

    // Baseline: 33 ml per kg + ~350 ml per 30 minutes of exercise
    const baseMl = w * 33;
    const exerciseMl = (mins / 30) * 350;
    const totalMl = Math.round(baseMl + exerciseMl);

    setResult({
      milliliters: totalMl,
      liters: Number((totalMl / 1000).toFixed(2)),
      glasses: Math.round(totalMl / 250),
    });
  };

  return (
    <div className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="water-weight" className="mb-2 block text-sm font-medium text-gray-300">
            Body Weight (kg)
          </label>
          <input
            id="water-weight"
            type="number"
            step="0.5"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div>
          <label htmlFor="water-mins" className="mb-2 block text-sm font-medium text-gray-300">
            Daily Workout Duration (minutes)
          </label>
          <input
            id="water-mins"
            type="number"
            min={0}
            max={360}
            value={workoutMins}
            onChange={(e) => setWorkoutMins(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
          >
            Calculate Water Intake
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      {result && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-cyan-500/30 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-cyan-400">Daily Target</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{result.liters} L</p>
          </div>
          <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-gray-400">Milliliters</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{result.milliliters} ml</p>
          </div>
          <div className="rounded-2xl border border-green-500/20 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-green-400">250 ml Glasses</p>
            <p className="mt-1 text-3xl font-extrabold text-white">~{result.glasses}</p>
          </div>
        </div>
      )}
    </div>
  );
}