"use client";

import { useState } from "react";

type UnitSystem = "metric" | "imperial";

type WaterResult = {
  liters: number;
  milliliters: number;
  ounces: number;
  glasses: number;
};

export default function WaterIntakeCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [weightKg, setWeightKg] = useState("70");
  const [weightLb, setWeightLb] = useState("154");
  const [workoutMins, setWorkoutMins] = useState("45");
  const [result, setResult] = useState<WaterResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (workoutMins.trim() === "") {
      setResult(null);
      setError("Enter daily workout duration in minutes (enter 0 for rest days).");
      return;
    }

    const mins = Number(workoutMins);
    let wKg = 0;

    if (unit === "metric") {
      wKg = Number(weightKg);
      if (
        !Number.isFinite(wKg) ||
        wKg < 25 ||
        wKg > 250 ||
        !Number.isFinite(mins) ||
        mins < 0 ||
        mins > 360
      ) {
        setResult(null);
        setError("Enter valid values (weight: 25–250 kg, workout: 0–360 min).");
        return;
      }
    } else {
      const lb = Number(weightLb);
      if (
        !Number.isFinite(lb) ||
        lb < 55 ||
        lb > 550 ||
        !Number.isFinite(mins) ||
        mins < 0 ||
        mins > 360
      ) {
        setResult(null);
        setError("Enter valid values (weight: 55–550 lb, workout: 0–360 min).");
        return;
      }
      wKg = lb * 0.45359237;
    }

    // Baseline: 33 ml per kg + ~350 ml per 30 minutes of exercise
    const baseMl = wKg * 33;
    const exerciseMl = (mins / 30) * 350;
    const totalMl = Math.round(baseMl + exerciseMl);

    setResult({
      milliliters: totalMl,
      liters: Number((totalMl / 1000).toFixed(2)),
      ounces: Math.round(totalMl / 29.5735),
      glasses: Math.round(totalMl / 250),
    });
  };

  return (
    <div className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      {/* Unit Toggle */}
      <div className="mb-6 inline-flex rounded-xl border border-blue-500/20 bg-black/40 p-1">
        <button
          type="button"
          onClick={() => {
            setUnit("metric");
            setResult(null);
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            unit === "metric"
              ? "bg-linear-to-r from-blue-600 to-green-500 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Metric (kg, ml/L)
        </button>
        <button
          type="button"
          onClick={() => {
            setUnit("imperial");
            setResult(null);
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            unit === "imperial"
              ? "bg-linear-to-r from-blue-600 to-green-500 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Imperial (lb, fl oz)
        </button>
      </div>

      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {unit === "metric" ? (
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
        ) : (
          <div>
            <label htmlFor="water-weight-lb" className="mb-2 block text-sm font-medium text-gray-300">
              Body Weight (lb)
            </label>
            <input
              id="water-weight-lb"
              type="number"
              step="1"
              value={weightLb}
              onChange={(e) => setWeightLb(e.target.value)}
              className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
              required
            />
          </div>
        )}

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
          {unit === "metric" ? (
            <>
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
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-cyan-500/30 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-wider text-cyan-400">Daily Target</p>
                <p className="mt-1 text-3xl font-extrabold text-white">{result.ounces} fl oz</p>
              </div>
              <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-wider text-gray-400">Liters Equivalent</p>
                <p className="mt-1 text-3xl font-extrabold text-white">{result.liters} L</p>
              </div>
              <div className="rounded-2xl border border-green-500/20 bg-black/40 p-4">
                <p className="text-xs uppercase tracking-wider text-green-400">8 fl oz Cups</p>
                <p className="mt-1 text-3xl font-extrabold text-white">~{Math.round(result.ounces / 8)}</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}