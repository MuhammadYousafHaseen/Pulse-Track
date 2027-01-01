"use client";

import { useState } from "react";

type UnitSystem = "metric" | "imperial";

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
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [weightLb, setWeightLb] = useState("154");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("9");
  const [activity, setActivity] = useState("1.55");
  const [result, setResult] = useState<CalorieResult | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const a = Number(age);
    const mult = Number(activity);

    if (!Number.isFinite(a) || a < 15 || a > 90) {
      setResult(null);
      setError("Enter a valid age between 15 and 90.");
      return;
    }

    let wKg = 0;
    let hCm = 0;

    if (unit === "metric") {
      wKg = Number(weightKg);
      hCm = Number(heightCm);
      if (
        !Number.isFinite(wKg) ||
        !Number.isFinite(hCm) ||
        wKg < 30 ||
        wKg > 250 ||
        hCm < 120 ||
        hCm > 230
      ) {
        setResult(null);
        setError("Enter valid values (weight: 30–250 kg, height: 120–230 cm).");
        return;
      }
    } else {
      const lb = Number(weightLb);
      const ft = Number(heightFt);
      const inches = Number(heightIn);
      const totalInches = ft * 12 + inches;

      if (
        !Number.isFinite(lb) ||
        !Number.isFinite(ft) ||
        !Number.isFinite(inches) ||
        lb < 66 ||
        lb > 550 ||
        ft < 3 ||
        ft > 8 ||
        inches < 0 ||
        inches >= 12 ||
        totalInches < 47 ||
        totalInches > 91
      ) {
        setResult(null);
        setError(
          "Enter valid values (weight: 66–550 lb, height: 3 ft 11 in – 7 ft 7 in, inches: 0–11)."
        );
        return;
      }

      wKg = lb * 0.45359237;
      hCm = totalInches * 2.54;
    }

    // Mifflin-St Jeor Equation
    const bmr =
      gender === "male"
        ? 10 * wKg + 6.25 * hCm - 5 * a + 5
        : 10 * wKg + 6.25 * hCm - 5 * a - 161;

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

        {unit === "metric" ? (
          <>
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
          </>
        ) : (
          <>
            <div>
              <label htmlFor="cal-weight-lb" className="mb-2 block text-sm font-medium text-gray-300">
                Weight (lb)
              </label>
              <input
                id="cal-weight-lb"
                type="number"
                step="0.1"
                value={weightLb}
                onChange={(e) => setWeightLb(e.target.value)}
                className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cal-height-ft" className="mb-2 block text-sm font-medium text-gray-300">
                  Height (ft)
                </label>
                <input
                  id="cal-height-ft"
                  type="number"
                  step="1"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  required
                />
              </div>
              <div>
                <label htmlFor="cal-height-in" className="mb-2 block text-sm font-medium text-gray-300">
                  Height (in)
                </label>
                <input
                  id="cal-height-in"
                  type="number"
                  step="0.5"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  className="w-full rounded-xl border border-blue-500/20 bg-black/50 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  required
                />
              </div>
            </div>
          </>
        )}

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