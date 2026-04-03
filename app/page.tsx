'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    ipType: '',
    inventionDescription: '',
    priorArt: '',
    industry: '',
    jurisdiction: 'United States (USPTO)',
    filingStrategy: 'Comprehensive protection',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.ipType || !form.inventionDescription) {
      setError('IP type and invention description are required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">💡</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-400 to-rose-600 bg-clip-text text-transparent">
              AI IP Filing Assistant
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate patent claims, trademark descriptions, prior art analysis, and IP filing strategies.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">IP Type *</label>
              <select name="ipType" value={form.ipType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required>
                <option value="">Select IP type...</option>
                <option value="Patent">Patent (Utility Patent)</option>
                <option value="Design Patent">Design Patent</option>
                <option value="Trademark">Trademark / Service Mark</option>
                <option value="Copyright">Copyright Registration</option>
                <option value="Trade Secret">Trade Secret Documentation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Jurisdiction</label>
              <select name="jurisdiction" value={form.jurisdiction} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
                <option value="United States (USPTO)">United States (USPTO)</option>
                <option value="European Union (EUIPO)">European Union (EUIPO)</option>
                <option value="United Kingdom (UKIPO)">United Kingdom (UKIPO)</option>
                <option value="China (CNIPA)">China (CNIPA)</option>
                <option value="Japan (JPO)">Japan (JPO)</option>
                <option value="Canada (CIPO)">Canada (CIPO)</option>
                <option value="International (WIPO PCT)">International (WIPO PCT)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Industry</label>
              <input type="text" name="industry" value={form.industry} onChange={handleChange} placeholder="e.g., Software, Medical Devices, Consumer Electronics" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Filing Strategy</label>
              <select name="filingStrategy" value={form.filingStrategy} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
                <option value="Comprehensive protection">Comprehensive protection</option>
                <option value="Cost-optimized (provisional first)">Cost-optimized (provisional first)</option>
                <option value="Speed to market">Speed to market (fast-track)</option>
                <option value="International coverage">International coverage (PCT)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Invention / Creation Description *</label>
              <textarea name="inventionDescription" value={form.inventionDescription} onChange={handleChange} rows={4} placeholder="Describe the invention, product, or creative work in detail. Include how it works, what problem it solves, and key distinguishing features..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Prior Art (if known)</label>
              <textarea name="priorArt" value={form.priorArt} onChange={handleChange} rows={3} placeholder="List any known similar products, existing patents, or prior art references..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-rose-600 to-rose-800 hover:from-rose-500 hover:to-rose-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Generating IP Filing Package...' : 'Generate IP Filing Package'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-rose-400 mb-4">IP Filing Package</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
