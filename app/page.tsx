"use client";
import { useState } from "react";

const SYSTEM_PROMPT = `You are an expert product launch strategist and go-to-market (GTM) specialist. Generate comprehensive product launch timelines and GTM schedules in markdown format.

Include these sections:
- **Product Overview & Value Proposition** (what it is, why customers need it)
- **Target Market & Buyer Persona** (demographics, psychographics, pain points)
- **Competitive Landscape** (direct/indirect competitors, differentiation)
- **Pre-Launch Phase** (brand positioning, messaging, PR prep, influencer outreach)
- **Launch Week Plan** (day-by-day activities, channels, assets)
- **Post-Launch Optimization** (feedback loops, iteration, scaling)
- **Channel Strategy** (paid ads, organic, partnerships, email, social)
- **Budget Allocation** (paid media %, content %, events %, PR %)
- **Success Metrics** (downloads, sign-ups, revenue, NPS, press coverage)
- **Launch Timeline** (Gantt-style schedule with milestones)

Be specific with dates, budgets, channel choices, and expected outcomes.`;

const MODEL = "deepseek-chat";

export default function ProductLauncher() {
  const [productType, setProductType] = useState("");
  const [launchBudget, setLaunchBudget] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [launchDate, setLaunchDate] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    if (!productType) {
      setError("Please fill in Product Type.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? ""}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: `Product Type: ${productType}\nLaunch Budget: ${launchBudget}\nTarget Market: ${targetMarket}\nCompetitors: ${competitors}\nPlanned Launch Date: ${launchDate}\n\nGenerate a comprehensive go-to-market (GTM) strategy and product launch timeline.`,
            },
          ],
          temperature: 0.7,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content ?? "No output.");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = `w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition`;
  const labelCls = `block text-sm font-medium text-gray-300 mb-1`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-teal-400 mb-2">🚀 AI Product Launch Planner</h1>
          <p className="text-gray-400">Generate go-to-market strategies, launch timelines, and GTM schedules for new products.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="space-y-5">
            <div>
              <label className={labelCls}>Product Type / Category *</label>
              <select className={inputCls} value={productType} onChange={(e) => setProductType(e.target.value)}>
                <option value="">Select product type</option>
                <option value="SaaS / Software">SaaS / Software</option>
                <option value="Mobile App">Mobile App</option>
                <option value="Consumer Hardware">Consumer Hardware</option>
                <option value="Physical Product / CPG">Physical Product / CPG</option>
                <option value="Marketplace Platform">Marketplace Platform</option>
                <option value="API / Developer Tool">API / Developer Tool</option>
                <option value="Gaming">Gaming / Interactive</option>
                <option value="Media / Content">Media / Content Platform</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Launch Budget</label>
                <input type="text" className={inputCls} placeholder="e.g. $50,000" value={launchBudget} onChange={(e) => setLaunchBudget(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Planned Launch Date</label>
                <input type="text" className={inputCls} placeholder="e.g. Q3 2026" value={launchDate} onChange={(e) => setLaunchDate(e.target.value)} />
              </div>
            </div>

            <div>
              <label className={labelCls}>Target Market</label>
              <textarea
                className={inputCls + " h-24 resize-none"}
                placeholder="e.g. B2B small businesses (5-50 employees), SaaS companies needing API integrations..."
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
              />
            </div>

            <div>
              <label className={labelCls}>Key Competitors</label>
              <textarea
                className={inputCls + " h-24 resize-none"}
                placeholder="e.g. Competitor A (dominates enterprise), Competitor B (strong in SMB)..."
                value={competitors}
                onChange={(e) => setCompetitors(e.target.value)}
              />
            </div>

            {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-3 text-red-300 text-sm">{error}</div>}

            <button
              onClick={run}
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition bg-teal-600 hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "⚙️ Building Launch Plan..." : "🚀 Generate Product Launch Plan"}
            </button>
          </section>

          <section className="bg-gray-900/60 border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-teal-300 mb-4">📅 Go-to-Market Strategy</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            ) : (
              <p className="text-gray-500 italic">Fill in the form and click generate to see your product launch GTM strategy.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
