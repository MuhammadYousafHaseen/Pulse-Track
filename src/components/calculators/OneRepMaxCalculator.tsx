"use client";

import { useState } from "react";

type WeightUnit = "kg" | "lb";

type OneRmResult = {
  oneRm: number;
  unit: WeightUnit;
  percentages: Array<{ pct: number; weight: number }>;
};

export default function OneRepMaxCalculator() {
  const [unit, setUnit] = useState<WeightUnit>("kg");
  const [weight, setWeight] = useState("60");
  const [reps, setReps] = useState("8");
  const [result, setResult] = useState<OneRmResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const w = Number(weight);
    const r = Number(reps);
    const maxWeight = unit === "kg" ? 500 : 1100;

    if (
      !Number.isFinite(w) ||
      !Number.isFinite(r) ||
      w <= 0 ||
      w > maxWeight ||
      r < 1 ||
      r > 20
    ) {
      setResult(null);
      setError(`Enter valid values (weight: 1–${maxWeight} ${unit}, reps: 1–20).`);
      return;
    }

    // Epley Formula: 1RM = w * (1 + r / 30)
    const oneRm = r === 1 ? w : w * (1 + r / 30);
    const pctList = [95, 90, 85, 80, 75, 70, 65, 60];

    setResult({
      oneRm: Number(oneRm.toFixed(1)),
      unit,
      percentages: pctList.map((pct) => ({
        pct,
        weight: Number(((oneRm * pct) / 100).toFixed(1)),
      })),
    });
  };

  return (
    <div className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      {/* Unit Toggle */}
      <div className="mb-6 inline-flex rounded-xl border border-blue-500/20 bg-black/40 p-1">
        <button
          type="button"
          onClick={() => {
            setUnit("kg");
            setWeight("60");
            setResult(null);
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            unit === "kg"
              ? "bg-linear-to-r from-blue-600 to-green-500 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Kilograms (kg)
        </button>
        <button
          type="button"
          onClick={() => {
            setUnit("lb");
            setWeight("135");
            setResult(null);
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            unit === "lb"
              ? "bg-linear-to-r from-blue-600 to-green-500 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Pounds (lb)
        </button>
      </div>

      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="orm-weight" className="mb-2 block text-sm font-medium text-gray-300">
            Weight Lifted ({unit})
          </label>
          <input
            id="orm-weight"
            type="number"
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div>
          <label htmlFor="orm-reps" className="mb-2 block text-sm font-medium text-gray-300">
            Reps Performed (1–20)
          </label>
          <input
            id="orm-reps"
            type="number"
            min={1}
            max={20}
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
          >
            Estimate 1RM
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      {result && (
        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-green-500/30 bg-black/40 p-5">
            <p className="text-xs uppercase tracking-wider text-gray-400">
              Estimated One-Rep Max (1RM)
            </p>
            <p className="mt-1 text-4xl font-extrabold text-white">
              {result.oneRm}{" "}
              <span className="text-lg font-medium text-green-400">{result.unit}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {result.percentages.map((row) => (
              <div
                key={row.pct}
                className="rounded-xl border border-blue-500/20 bg-black/30 p-3 text-center"
              >
                <p className="text-xs text-cyan-400">{row.pct}% of 1RM</p>
                <p className="mt-1 text-lg font-bold text-white">
                  {row.weight} {result.unit}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}