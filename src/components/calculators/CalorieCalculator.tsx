"use client";

import { useState } from "react";

type CalorieResult = {
  bmr: number;
  maintenance: number;
  fatLoss: number;
  leanGain: number;
};

const ACTIVITY_MULTIPLIERS = [
  { label: "Sedentary (desk job, little exercise)", value: 1.2 },
  { label: "Lightly active (1–3 days/week)", value: 1.375 },
  { label: "Moderately active (3–5 days/week)", value: 1.55 },
  { label: "Very active (6–7 days/week)", value: 1.725 },
  { label: "Extra active (physical job + hard training)", value: 1.9 },
];

export default function CalorieCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [activity, setActivity] = useState("1.55");
  const [result, setResult] = useState<CalorieResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const a = Number(age);
    const w = Number(weightKg);
    const h = Number(heightCm);
    const mult = Number(activity);

    if (
      !a ||
      !w ||
      !h ||
      a < 15 ||
      a > 90 ||
      w < 30 ||
      w > 250 ||
      h < 120 ||
      h > 230
    ) {
      setResult(null);
      setError("Enter valid values (age: 15–90, weight: 30–250 kg, height: 120–230 cm).");
      return;
    }

    // Mifflin-St Jeor Equation
    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = bmr * mult;

    setResult({
      bmr: Math.round(bmr),
      maintenance: Math.round(maintenance),
      fatLoss: Math.round(maintenance - 400),
      leanGain: Math.round(maintenance + 250),
    });
  };

  return (
    <div className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      <form onSubmit={handleCalculate} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cal-gender" className="mb-2 block text-sm font-medium text-gray-300">
            Sex
          </label>
          <select
            id="cal-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as "male" | "female")}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div>
          <label htmlFor="cal-age" className="mb-2 block text-sm font-medium text-gray-300">
            Age (years)
          </label>
          <input
            id="cal-age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div>
          <label htmlFor="cal-weight" className="mb-2 block text-sm font-medium text-gray-300">
            Weight (kg)
          </label>
          <input
            id="cal-weight"
            type="number"
            step="0.1"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div>
          <label htmlFor="cal-height" className="mb-2 block text-sm font-medium text-gray-300">
            Height (cm)
          </label>
          <input
            id="cal-height"
            type="number"
            step="0.1"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cal-activity" className="mb-2 block text-sm font-medium text-gray-300">
            Weekly Activity Level
          </label>
          <select
            id="cal-activity"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
          >
            {ACTIVITY_MULTIPLIERS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
          >
            Calculate Calories
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      {result && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-gray-400">BMR</p>
            <p className="mt-1 text-2xl font-bold text-white">{result.bmr}</p>
            <p className="text-xs text-gray-500">kcal / day at rest</p>
          </div>
          <div className="rounded-2xl border border-green-500/30 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-green-400">Maintenance</p>
            <p className="mt-1 text-2xl font-bold text-white">{result.maintenance}</p>
            <p className="text-xs text-gray-500">kcal / day</p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-cyan-400">Moderate Fat Loss</p>
            <p className="mt-1 text-2xl font-bold text-white">{result.fatLoss}</p>
            <p className="text-xs text-gray-500">~400 kcal deficit</p>
          </div>
          <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-wider text-blue-400">Lean Muscle Gain</p>
            <p className="mt-1 text-2xl font-bold text-white">{result.leanGain}</p>
            <p className="text-xs text-gray-500">~250 kcal surplus</p>
          </div>
        </div>
      )}
    </div>
  );
}