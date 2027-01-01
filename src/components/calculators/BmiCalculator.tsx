"use client";

import { useState } from "react";

type UnitSystem = "metric" | "imperial";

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
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [weightLb, setWeightLb] = useState("154");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("9");
  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let bmi = 0;

    if (unit === "metric") {
      const weight = Number(weightKg);
      const height = Number(heightCm);

      if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight < 20 ||
        weight > 300 ||
        height < 100 ||
        height > 250
      ) {
        setResult(null);
        setError("Enter valid values (weight: 20–300 kg, height: 100–250 cm).");
        return;
      }

      const heightM = height / 100;
      bmi = weight / (heightM * heightM);
    } else {
      const lb = Number(weightLb);
      const ft = Number(heightFt);
      const inches = Number(heightIn);
      const totalInches = ft * 12 + inches;

      if (
        !Number.isFinite(lb) ||
        !Number.isFinite(ft) ||
        !Number.isFinite(inches) ||
        lb < 44 ||
        lb > 660 ||
        ft < 3 ||
        ft > 8 ||
        inches < 0 ||
        inches >= 12 ||
        totalInches < 39 ||
        totalInches > 98
      ) {
        setResult(null);
        setError(
          "Enter valid values (weight: 44–660 lb, height: 3 ft 3 in – 8 ft 2 in, inches: 0–11)."
        );
        return;
      }

      bmi = (lb / (totalInches * totalInches)) * 703;
    }

    setResult({ bmi: Number(bmi.toFixed(1)), ...classifyBmi(bmi) });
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
          Metric (kg, cm)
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
          Imperial (lb, ft/in)
        </button>
      </div>

      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {unit === "metric" ? (
          <>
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
          </>
        ) : (
          <>
            <div>
              <label htmlFor="weightLb" className="mb-2 block text-sm font-medium text-gray-300">
                Weight (lb)
              </label>
              <input
                id="weightLb"
                type="number"
                step="0.1"
                value={weightLb}
                onChange={(e) => setWeightLb(e.target.value)}
                className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                placeholder="e.g. 154"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="heightFt" className="mb-2 block text-sm font-medium text-gray-300">
                  Height (ft)
                </label>
                <input
                  id="heightFt"
                  type="number"
                  step="1"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  placeholder="5"
                  required
                />
              </div>
              <div>
                <label htmlFor="heightIn" className="mb-2 block text-sm font-medium text-gray-300">
                  Height (in)
                </label>
                <input
                  id="heightIn"
                  type="number"
                  step="0.5"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  placeholder="9"
                  required
                />
              </div>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
          >
            Calculate BMI
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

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