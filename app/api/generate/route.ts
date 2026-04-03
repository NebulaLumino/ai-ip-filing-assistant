import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { ipType, inventionDescription, priorArt, industry, jurisdiction, filingStrategy } = body;

  if (!ipType || !inventionDescription) {
    return NextResponse.json({ error: 'IP type and invention description are required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are a senior intellectual property attorney with expertise in patent and trademark law. Generate a comprehensive IP filing package based on the following details:

**IP Type:** ${ipType}
**Invention/Creation Description:** ${inventionDescription}
**Prior Art:** ${priorArt || 'None identified'}
**Industry:** ${industry || 'General'}
**Jurisdiction:** ${jurisdiction || 'United States (USPTO)'}
**Filing Strategy:** ${filingStrategy || 'Comprehensive protection'}

Please generate the following:

1. **PATENT CLAIM / TRADEMARK DESCRIPTION** — 
   ${ipType === 'Patent' ? 'Draft a complete patent claim set including: independent claim, 2-3 dependent claims, and a full specification. Include abstract, field of invention, background, and detailed description of preferred embodiments.' : 'Draft a comprehensive trademark description covering: the mark itself, goods/services description in trademark class format, distinctiveness arguments, and likelihood of confusion analysis.'}

2. **PRIOR ART ANALYSIS** — A detailed analysis of the provided prior art, identifying:
   - Key similarities and differences from the invention/mark
   - Potential citations and their relevance
   - Strategies to distinguish from prior art

3. **FILING STRATEGY** — A comprehensive IP protection strategy including:
   - Recommended filing sequence (provisional first, then full, PCT if applicable)
   - Related IP to consider protecting simultaneously
   - International filing recommendations for ${jurisdiction}
   - Cost optimization strategies

4. **COST ESTIMATE** — A detailed cost breakdown including:
   - Government filing fees ( USPTO or relevant authority)
   - Attorney/agent fees (estimated ranges)
   - Maintenance/renewal costs
   - International filing cost estimates

Format clearly with markdown headers.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
