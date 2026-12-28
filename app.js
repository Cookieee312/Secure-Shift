const companies = {
  retail: ['target', 'walmart', 'amazon', 'costco', 'best buy', 'the home depot', 'home depot'],
  finance: ['jpmorgan chase', 'jpmorgan', 'chase', 'bank of america', 'visa', 'mastercard', 'goldman sachs'],
  healthcare: ['pfizer', 'johnson & johnson', 'unitedhealth', 'cvs health', 'moderna'],
  technology: ['microsoft', 'google', 'alphabet', 'apple', 'ibm', 'nvidia'],
  manufacturing: ['toyota', 'ford', 'general motors', 'siemens', 'boeing']
};

const trends = {
  retail: {
    name: 'Retail',
    items: ['Personalized product discovery and marketing', 'AI-assisted inventory and supply chain operations', 'Fraud prevention and customer support'],
    source: 'https://a-us.storyblok.com/f/1021220/x/e0d7fee334/nrf-retail-ai-trends-2025_final-report-122025.pdf',
    sourceName: 'NRF Retail AI Trends 2025'
  },
  finance: {
    name: 'Financial services',
    items: ['Fraud and anomaly detection', 'AI-assisted customer service', 'Automating document and compliance workflows'],
    source: 'https://www.nist.gov/itl/ai-risk-management-framework',
    sourceName: 'NIST AI Risk Management Framework'
  },
  healthcare: {
    name: 'Healthcare',
    items: ['Clinical documentation support', 'Medical imaging and decision support', 'Administrative workflow automation'],
    source: 'https://www.nist.gov/itl/ai-risk-management-framework',
    sourceName: 'NIST AI Risk Management Framework'
  },
  technology: {
    name: 'Technology',
    items: ['AI-assisted software development', 'Productivity copilots and knowledge search', 'Security monitoring and automation'],
    source: 'https://www.nist.gov/itl/ai-risk-management-framework',
    sourceName: 'NIST AI Risk Management Framework'
  },
  manufacturing: {
    name: 'Manufacturing',
    items: ['Predictive maintenance', 'Automated visual quality inspection', 'Supply chain and production planning'],
    source: 'https://www.nist.gov/itl/ai-risk-management-framework',
    sourceName: 'NIST AI Risk Management Framework'
  }
};

const form = document.querySelector('#industry-form');
const companyInput = document.querySelector('#company');
const sectorInput = document.querySelector('#sector');
const result = document.querySelector('#industry-result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const company = companyInput.value.trim();
  if (!company) {
    companyInput.setCustomValidity('Enter a company name.');
    companyInput.reportValidity();
    return;
  }
  const matchedSector = Object.keys(companies).find((sector) => companies[sector].includes(company.toLowerCase()));
  const sector = sectorInput.value || matchedSector;
  result.replaceChildren();

  if (!sector) {
    result.className = 'industry-result error';
    result.textContent = 'We don’t recognize that company yet. Select an industry to explore its trends.';
    sectorInput.focus();
    return;
  }

  const trend = trends[sector];
  result.className = 'industry-result';
  const heading = document.createElement('h3');
  heading.textContent = `${company} · ${trend.name}`;
  const intro = document.createElement('p');
  intro.textContent = `${sectorInput.value ? 'Selected industry' : 'Recognized company'}: ${trend.name}. Common areas of AI adoption include:`;
  const list = document.createElement('ul');
  trend.items.forEach((item) => {
    const entry = document.createElement('li');
    entry.textContent = item;
    list.append(entry);
  });
  const note = document.createElement('p');
  note.textContent = 'These are general sector examples, not claims about this company. This preview uses curated content, not live AI.';
  const source = document.createElement('a');
  source.href = trend.source;
  source.target = '_blank';
  source.rel = 'noopener noreferrer';
  source.textContent = trend.name === 'Retail' ? `Read ${trend.sourceName} ↗` : `Explore responsible AI with ${trend.sourceName} ↗`;
  result.append(heading, intro, list, note, source);
});

companyInput.addEventListener('input', () => companyInput.setCustomValidity(''));
