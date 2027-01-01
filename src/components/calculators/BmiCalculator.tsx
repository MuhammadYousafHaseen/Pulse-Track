"use client";

import { useState } from "react";

type BmiResult = {
  bmi: number;
  category: string;
  colorClass: string;
  note: string;
};

function classifyBmi(bmi: number): Omit<BmiResult, "bmi"> {
  if (bmi < 18.5) {
    return {
      category: "Underweight",
      colorClass: "text-cyan-400",
      note: "Below the standard adult range. Consider focusing on nutrient-dense meals and consulting a healthcare professional if unintentional.",
    };
  }
  if (bmi < 25) {
    return {
      category: "Normal weight",
      colorClass: "text-green-400",
      note: "Within the standard adult BMI range. Maintain regular strength training, cardio, and balanced nutrition.",
    };
  }
  if (bmi < 30) {
    return {
      category: "Overweight",
      colorClass: "text-yellow-400",
      note: "Above the standard range. Note that BMI does not distinguish between muscle mass and body fat.",
    };
  }
  return {
    category: "Obesity",
    colorClass: "text-red-400",
    note: "Significantly above the standard range. Consider discussing personalized health goals with a qualified doctor.",
  };
}

export default function BmiCalculator() {
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const weight = Number(weightKg);
    const height = Number(heightCm);

    if (!weight || !height || weight < 20 || weight > 300 || height < 100 || height > 250) {
      setResult(null);
      setError("Enter valid values (weight: 20–300 kg, height: 100–250 cm).");
      return;
    }

    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    setResult({ bmi: Number(bmi.toFixed(1)), ...classifyBmi(bmi) });
  };

  return (
    <div className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="weightKg" className="mb-2 block text-sm font-medium text-gray-300">
            Weight (kg)
          </label>
          <input
            id="weightKg"
            type="number"
            step="0.1"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            placeholder="e.g. 70"
            required
          />
        </div>

        <div>
          <label htmlFor="heightCm" className="mb-2 block text-sm font-medium text-gray-300">
            Height (cm)
          </label>
          <input
            id="heightCm"
            type="number"
            step="0.1"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            placeholder="e.g. 175"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
          >
            Calculate BMI
          </button>
        </div>
      </form>

      {error && (
        <p className="mt-4 text-sm text-red-400">{error}</p>
      )}

      {result && (
        <div className="mt-6 rounded-2xl border border-blue-500/20 bg-black/40 p-5">
          <p className="text-xs uppercase tracking-wider text-gray-400">Your Result</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-3">
            <span className="text-4xl font-extrabold text-white">{result.bmi}</span>
            <span className={`text-lg font-semibold ${result.colorClass}`}>
              {result.category}
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-gray-300">{result.note}</p>
        </div>
      )}
    </div>
  );
}