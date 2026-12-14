import {
  DEFAULT_PORTFOLIO_DATA,
  ExperienceItem,
  PortfolioProfile,
  PortfolioProject,
} from '../data/portfolioData';

export function buildWrappedSummaryText(profile: PortfolioProfile): string {
  const topProjects = profile.projects
    .slice(0, 4)
    .map((p, idx) => `0${idx + 1}. ${p.title} — ${p.domainTag}`)
    .join('\n');

  const topSkills = profile.wrapped.skillTracks
    .map((track) => `${track.name} (${track.share}%)`)
    .join(' · ');

  return [
    `${profile.name} — Build Wrapped ${profile.wrapped.edition}`,
    `${profile.role} · ${profile.organization}`,
    `${profile.wrapped.yearsExperience} years · ${profile.wrapped.companiesServed} organizations`,
    '',
    `Archetype: ${profile.wrapped.archetype}`,
    `"${profile.wrapped.quote}"`,
    '',
    'Principal Systems:',
    topProjects,
    '',
    `Capability Split: ${topSkills}`,
    `Email: ${profile.email}`,
  ].join('\n');
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function downloadWrappedCardPng(profile: PortfolioProfile): void {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base obsidian backdrop
  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural radial warm amber glow in upper right
  const glow = ctx.createRadialGradient(880, 180, 30, 880, 180, 560);
  glow.addColorStop(0, 'rgba(245, 184, 46, 0.22)');
  glow.addColorStop(0.5, 'rgba(245, 184, 46, 0.05)');
  glow.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer editorial frame
  drawRoundedRect(ctx, 52, 52, width - 104, height - 104, 28);
  ctx.fillStyle = '#101014';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header metadata row
  ctx.fillStyle = '#F5B82E';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`BUILD WRAPPED · ${profile.wrapped.edition}`, 104, 132);

  ctx.fillStyle = '#B4B4C0';
  ctx.font = '400 20px "JetBrains Mono", monospace';
  const headerTag = 'ONTOLOGY GRAPH';
  const headerTagW = ctx.measureText(headerTag).width;
  ctx.fillText(headerTag, width - 104 - headerTagW, 132);

  // Divider line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(104, 164);
  ctx.lineTo(width - 104, 164);
  ctx.stroke();

  // Name & Role
  ctx.fillStyle = '#F5F5F7';
  ctx.font = '700 68px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(profile.name, 104, 256);

  ctx.fillStyle = '#B4B4C0';
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`${profile.role} · ${profile.organization}`, 104, 306);

  // Archetype highlight block
  drawRoundedRect(ctx, 104, 350, width - 208, 168, 20);
  ctx.fillStyle = '#16161D';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 184, 46, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#A6A6B2';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('2026 PLATFORM ARCHETYPE', 140, 398);

  ctx.fillStyle = '#F5B82E';
  ctx.font = '700 42px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(profile.wrapped.archetype, 140, 452);

  ctx.fillStyle = '#D4D4DC';
  ctx.font = '400 21px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `${profile.wrapped.yearsExperience} years · ${profile.wrapped.companiesServed} companies · ${profile.wrapped.fortune500Count} Fortune 500 · ${profile.wrapped.coreLanguage}`,
    140,
    492
  );

  // Focus Split bars
  ctx.fillStyle = '#A6A6B2';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('PLATFORM CAPABILITY SPLIT', 104, 578);

  let yCursor = 618;
  profile.wrapped.skillTracks.slice(0, 4).forEach((track, i) => {
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(track.name, 104, yCursor);

    ctx.fillStyle = i === 0 ? '#F5B82E' : '#D4D4DC';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    const pct = `${track.share}%`;
    ctx.fillText(pct, width - 104 - ctx.measureText(pct).width, yCursor);

    // Track bar bg
    drawRoundedRect(ctx, 104, yCursor + 14, width - 208, 12, 6);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.fill();

    // Track bar fill
    const barW = Math.max(24, ((width - 208) * Math.min(100, track.share)) / 100);
    drawRoundedRect(ctx, 104, yCursor + 14, barW, 12, 6);
    ctx.fillStyle = i === 0 ? '#F5B82E' : '#D4D4DC';
    ctx.fill();

    yCursor += 66;
  });

  // Principal Systems list
  ctx.fillStyle = '#A6A6B2';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('PRINCIPAL SYSTEMS', 104, 920);

  let projY = 966;
  profile.projects.slice(0, 4).forEach((proj, idx) => {
    ctx.fillStyle = '#F5B82E';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText(`0${idx + 1}.`, 104, projY);

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 25px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(proj.title, 158, projY);

    ctx.fillStyle = '#A6A6B2';
    ctx.font = '400 20px "Plus Jakarta Sans", system-ui, sans-serif';
    const meta = proj.domainTag;
    const metaW = ctx.measureText(meta).width;
    ctx.fillText(meta, width - 104 - metaW, projY);

    projY += 48;
  });

  // 2009 -> 2026 Career Arc stepping blocks
  const arcY = 1168;
  const milestones = profile.wrapped.careerMilestones;
  const gap = 10;
  const totalW = width - 208;
  const cellW = (totalW - gap * (milestones.length - 1)) / milestones.length;
  const palette = ['#2B2B34', '#5A4A24', '#9A7724', '#F5B82E'];

  milestones.forEach((m, idx) => {
    const x = 104 + idx * (cellW + gap);
    const h = 14 + m.intensity * 8;
    drawRoundedRect(ctx, x, arcY + (46 - h), cellW, h, 5);
    ctx.fillStyle = palette[Math.min(3, Math.max(0, m.intensity - 1))];
    ctx.fill();
  });

  // Footer
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.moveTo(104, 1244);
  ctx.lineTo(width - 104, 1244);
  ctx.stroke();

  ctx.fillStyle = '#B4B4C0';
  ctx.font = '400 19px "JetBrains Mono", monospace';
  ctx.fillText(profile.email, 104, 1280);

  const stamp = `SINCE ${profile.buildingSince} · ${profile.wrapped.edition} EDITION`;
  ctx.fillText(stamp, width - 104 - ctx.measureText(stamp).width, 1280);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `${profile.shortBrand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-build-wrapped-${profile.wrapped.edition}.png`;
  link.href = dataUrl;
  link.click();
}

export function parseImportedResume(
  rawText: string,
  base: PortfolioProfile = DEFAULT_PORTFOLIO_DATA
): { profile: PortfolioProfile; mode: 'json' | 'text'; summary: string } {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Paste your resume JSON, Markdown, or text before applying.');
  }

  if (trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    const basics = (parsed.basics as Record<string, unknown>) || {};
    const workList = Array.isArray(parsed.work) ? (parsed.work as Record<string, unknown>[]) : [];
    const projList = Array.isArray(parsed.projects)
      ? (parsed.projects as Record<string, unknown>[])
      : [];

    const mappedProjects: PortfolioProject[] =
      projList.length > 0
        ? projList.map((item, idx) => {
            const keywords = Array.isArray(item.keywords)
              ? item.keywords.map(String)
              : Array.isArray(item.stack)
                ? item.stack.map(String)
                : ['TypeScript'];
            const lower = `${String(item.name || item.title || '')} ${keywords.join(' ')}`.toLowerCase();
            const category: PortfolioProject['category'] =
              lower.includes('ai') || lower.includes('mcp') || lower.includes('rag')
                ? 'AI-Native'
                : lower.includes('react') || lower.includes('next') || lower.includes('module')
                  ? 'Web Platforms'
                  : 'Distributed & API';

            return {
              id: `imported-proj-${idx + 1}`,
              index: String(idx + 1).padStart(2, '0'),
              tier: idx < 4 ? 'Principal work' : 'Foundation',
              domainTag: String(item.entity || item.domainTag || 'Platform systems'),
              title: String(item.name || item.title || `System ${idx + 1}`),
              subtitle: String(item.subtitle || item.role || 'Production Platform System'),
              category,
              year: String(item.endDate || item.year || '2026'),
              stack: keywords.slice(0, 6),
              impactMetric:
                Array.isArray(item.highlights) && item.highlights[0]
                  ? String(item.highlights[0])
                  : 'Imported platform build',
              summary: String(item.description || item.summary || 'Imported from resume JSON.'),
              architecture:
                Array.isArray(item.highlights) && item.highlights.length > 0
                  ? item.highlights.map(String).join(' ')
                  : 'Modular platform architecture with clear contracts.',
              challenge: 'Scaling team velocity while keeping reliability and contracts strict.',
              outcome:
                Array.isArray(item.highlights) && item.highlights[0]
                  ? String(item.highlights[0])
                  : 'Shipped cleanly to production.',
              externalUrl: typeof item.url === 'string' ? item.url : undefined,
              externalLabel: typeof item.url === 'string' ? 'Visit site' : undefined,
              image: base.projects[idx % base.projects.length]?.image,
              featured: idx === 0,
              visualTone: 'from-[#161519] to-[#0a0a0d]',
            };
          })
        : base.projects;

    const mappedExperience: ExperienceItem[] =
      workList.length > 0
        ? workList.map((w, idx) => {
            const start = String(w.startDate || '2022').slice(0, 4);
            const end = w.endDate ? String(w.endDate).slice(0, 4) : 'Present';
            return {
              id: `imported-exp-${idx + 1}`,
              yearMarker: start,
              role: String(w.position || w.role || 'Software Engineer'),
              organization: String(w.name || w.company || 'Organization'),
              period: `${start} — ${end}`,
              location: String(w.location || 'Remote'),
              summary: String(w.summary || ''),
              stack: Array.isArray(w.keywords) ? w.keywords.map(String) : [],
              highlights: Array.isArray(w.highlights) ? w.highlights.map(String) : [],
            };
          })
        : base.experience;

    const fullName =
      typeof basics.name === 'string'
        ? basics.name
        : typeof parsed.name === 'string'
          ? parsed.name
          : base.name;

    return {
      mode: 'json',
      summary: `Synced ${mappedProjects.length} systems and ${mappedExperience.length} roles from JSON.`,
      profile: {
        ...base,
        name: fullName,
        role:
          typeof basics.label === 'string'
            ? basics.label
            : typeof parsed.role === 'string'
              ? parsed.role
              : base.role,
        email: typeof basics.email === 'string' ? basics.email : base.email,
        heroLead: typeof basics.summary === 'string' ? basics.summary : base.heroLead,
        projects: mappedProjects,
        experience: mappedExperience,
      },
    };
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstHeading = lines[0]?.replace(/^#+\s*/, '') || base.name;
  const emailMatch = trimmed.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const bullets = lines
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) => l.replace(/^[-*•]\s+/, ''));

  return {
    mode: 'text',
    summary: `Parsed header and ${bullets.length} highlights from Markdown/text.`,
    profile: {
      ...base,
      name: firstHeading.length < 48 ? firstHeading : base.name,
      email: emailMatch ? emailMatch[0] : base.email,
      experience:
        bullets.length > 0
          ? [
              {
                ...base.experience[0],
                highlights: bullets.slice(0, 6),
              },
              ...base.experience.slice(1),
            ]
          : base.experience,
    },
  };
}
