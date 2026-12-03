import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssessmentStore, useFavoritesStore } from '../store';
import { CAREERS } from '../data/careers';
import { CAREER_DOMAINS } from '../data/domains';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import {
  Search, ChevronRight, Clock, Heart, Compass, GitCompare, Layers, Check, ShieldAlert
} from 'lucide-react';
import type { RiasecType } from '../types';

const DIFFICULTY_COLORS = {
  beginner: 'success',
  intermediate: 'warning',
  advanced: 'danger',
} as const;

const SECTOR_LABELS: Record<string, { label: string; variant: 'primary' | 'default' | 'info' | 'warning' }> = {
  government: { label: 'Government / Public', variant: 'primary' },
  private: { label: 'Private Sector', variant: 'default' },
  both: { label: 'Govt & Private', variant: 'info' },
  freelance: { label: 'Freelance / Independent', variant: 'warning' },
};

const RIASEC_TYPES: RiasecType[] = [
  'Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional',
];

export default function CareerExplorerPage() {
  const navigate = useNavigate();
  const { careerMatches, assessment } = useAssessmentStore();
  const { favorites, toggleFavorite, compareIds, toggleCompare } = useFavoritesStore();

  const [search, setSearch] = useState('');
  const [domainSearch, setDomainSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedRiasec, setSelectedRiasec] = useState<'All' | RiasecType>('All');
  const [selectedQualification, setSelectedQualification] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedSector, setSelectedSector] = useState('All');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'match' | 'alpha'>(assessment.isComplete ? 'match' : 'alpha');

  const getMatchScore = (careerId: string) => {
    if (!assessment.isComplete) return null;
    const match = careerMatches.find((m) => m.careerId === careerId);
    return match?.score ?? null;
  };

  const domainCounts = useMemo(() => {
    const map: Record<string, number> = {};
    CAREERS.forEach((c) => {
      map[c.domainId] = (map[c.domainId] ?? 0) + 1;
    });
    return map;
  }, []);

  const filteredDomains = useMemo(() => {
    const q = domainSearch.trim().toLowerCase();
    if (!q) return CAREER_DOMAINS;
    return CAREER_DOMAINS.filter(
      (d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );
  }, [domainSearch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CAREERS
      .filter((c) => {
        const matchesSearch =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.skills.some((s) => s.name.toLowerCase().includes(q));
        const matchesDomain = selectedDomain === 'All' || c.domainId === selectedDomain;
        const matchesRiasec =
          selectedRiasec === 'All' ||
          c.coreRiasec.includes(selectedRiasec) ||
          c.supportingRiasec.includes(selectedRiasec);
        const matchesQual = selectedQualification === 'All' || c.qualificationLevel === selectedQualification;
        const matchesDiff = selectedDifficulty === 'All' || c.difficulty === selectedDifficulty;
        const matchesDur = selectedDuration === 'All' || c.prepDurationRange === selectedDuration;
        const matchesSector =
          selectedSector === 'All' ||
          c.sector === selectedSector ||
          (selectedSector === 'government' && c.sector === 'both') ||
          (selectedSector === 'private' && c.sector === 'both');
        const matchesFav = !favoritesOnly || favorites.includes(c.id);
        return (
          matchesSearch &&
          matchesDomain &&
          matchesRiasec &&
          matchesQual &&
          matchesDiff &&
          matchesDur &&
          matchesSector &&
          matchesFav
        );
      })
      .sort((a, b) => {
        if (sortBy === 'match' && assessment.isComplete && careerMatches.length > 0) {
          const sa = getMatchScore(a.id) ?? 0;
          const sb = getMatchScore(b.id) ?? 0;
          if (sb !== sa) return sb - sa;
        }
        return a.title.localeCompare(b.title);
      });
  }, [
    search,
    selectedDomain,
    selectedRiasec,
    selectedQualification,
    selectedDifficulty,
    selectedDuration,
    selectedSector,
    favoritesOnly,
    favorites,
    sortBy,
    careerMatches,
    assessment.isComplete,
  ]);

  const clearAllFilters = () => {
    setSearch('');
    setDomainSearch('');
    setSelectedDomain('All');
    setSelectedRiasec('All');
    setSelectedQualification('All');
    setSelectedDifficulty('All');
    setSelectedDuration('All');
    setSelectedSector('All');
    setFavoritesOnly(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Career Explorer</h1>
          <p className="text-slate-500 text-sm mt-1">
            Explore {CAREERS.length} careers across {CAREER_DOMAINS.length} domains — no account required.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFavoritesOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
              favoritesOnly
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${favoritesOnly ? 'fill-current text-red-500' : ''}`} />
            Saved ({favorites.length})
          </button>
          <Button
            variant={compareIds.length >= 2 ? 'primary' : 'outline'}
            size="sm"
            onClick={() => navigate('/careers/compare')}
            icon={<GitCompare className="w-4 h-4" />}
          >
            Compare ({compareIds.length}/3)
          </Button>
        </div>
      </div>

      {/* Searchable 20 Career Domains Browser */}
      <Card padding="sm" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-primary-500" /> Browse 20 Career Domains
          </span>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter domains..."
                value={domainSearch}
                onChange={(e) => setDomainSearch(e.target.value)}
                className="pl-8 pr-3 py-1 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            {selectedDomain !== 'All' && (
              <button
                onClick={() => setSelectedDomain('All')}
                className="text-xs font-semibold text-primary-600 hover:underline"
              >
                Show All
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1.5">
          <button
            onClick={() => setSelectedDomain('All')}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              selectedDomain === 'All'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Domains ({CAREERS.length})
          </button>
          {filteredDomains.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedDomain(d.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedDomain === d.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {d.number}. {d.name} ({domainCounts[d.id] ?? 0})
            </button>
          ))}
        </div>
      </Card>

      {/* Role Search + Multi-Faceted Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search job roles, skills, or keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <select
          value={selectedDomain}
          onChange={(e) => setSelectedDomain(e.target.value)}
          aria-label="Filter by domain"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All 20 Domains</option>
          {CAREER_DOMAINS.map((d) => (
            <option key={d.id} value={d.id}>{d.number}. {d.name}</option>
          ))}
        </select>
        <select
          value={selectedRiasec}
          onChange={(e) => setSelectedRiasec(e.target.value as any)}
          aria-label="Filter by RIASEC interest"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All RIASEC Interests</option>
          {RIASEC_TYPES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select
          value={selectedQualification}
          onChange={(e) => setSelectedQualification(e.target.value)}
          aria-label="Filter by qualification"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Qualifications</option>
          <option value="no_degree">No Formal Degree Required</option>
          <option value="school_12th">School / 10th–12th</option>
          <option value="diploma">Diploma / ITI / Certificate</option>
          <option value="bachelors">Bachelor&apos;s Degree</option>
          <option value="masters_phd">Master&apos;s / PhD</option>
        </select>
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Difficulty Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <select
          value={selectedDuration}
          onChange={(e) => setSelectedDuration(e.target.value)}
          aria-label="Filter by preparation duration"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Prep Durations</option>
          <option value="short">Short (&le; 6 months)</option>
          <option value="medium">Medium (6–12 months)</option>
          <option value="long">Long (12+ months / years)</option>
        </select>
        <select
          value={selectedSector}
          onChange={(e) => setSelectedSector(e.target.value)}
          aria-label="Filter by sector"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Sectors (Govt & Private)</option>
          <option value="government">Government / Public Sector</option>
          <option value="private">Private Sector</option>
          <option value="freelance">Freelance / Independent</option>
        </select>
      </div>

      {/* Results bar + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <div>
          Showing <strong>{filtered.length}</strong> career{filtered.length !== 1 ? 's' : ''}
          {!assessment.isComplete && (
            <span className="ml-2 text-xs text-slate-400">
              · Complete the assessment to unlock personalized match scores
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {(search || selectedDomain !== 'All' || selectedRiasec !== 'All' || selectedQualification !== 'All' || selectedDifficulty !== 'All' || selectedDuration !== 'All' || selectedSector !== 'All' || favoritesOnly) && (
            <button onClick={clearAllFilters} className="text-xs text-primary-600 hover:underline font-medium">
              Reset Filters
            </button>
          )}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {assessment.isComplete && <option value="match">Sort: Best Match</option>}
            <option value="alpha">Sort: A–Z</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Compass className="w-16 h-16" />}
          title="No careers match your filters"
          description="Try adjusting your search or multi-domain filters"
          action={{ label: 'Clear All Filters', onClick: clearAllFilters }}
        />
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((career) => {
            const matchScore = getMatchScore(career.id);
            const isFav = favorites.includes(career.id);
            const isCompared = compareIds.includes(career.id);
            const sectorBadge = career.sector ? SECTOR_LABELS[career.sector] : null;
            return (
              <Card key={career.id} className="flex flex-col hover:border-primary-200 hover:shadow-md transition-all duration-200">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    <Badge variant="default" className="whitespace-normal text-left leading-snug">
                      {career.category}
                    </Badge>
                    {sectorBadge && (
                      <Badge variant={sectorBadge.variant} size="sm">
                        {sectorBadge.label}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {matchScore !== null && (
                      <Badge variant={matchScore >= 70 ? 'primary' : matchScore >= 50 ? 'success' : 'default'}>
                        {matchScore}% match
                      </Badge>
                    )}
                    <button
                      onClick={() => toggleCompare(career.id)}
                      title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isCompared
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-slate-400 hover:text-primary-600 hover:bg-primary-50'
                      }`}
                    >
                      {isCompared ? <Check className="w-4 h-4" /> : <GitCompare className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => toggleFavorite(career.id)}
                      title={isFav ? 'Remove from saved' : 'Save favorite'}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isFav ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-400 hover:bg-red-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1.5">{career.title}</h3>
                <p className="text-sm text-slate-600 mb-3 flex-1 leading-relaxed line-clamp-3">{career.description}</p>

                {matchScore !== null && (
                  <ProgressBar value={matchScore} max={100} color={matchScore >= 70 ? 'primary' : 'success'} className="mb-3" />
                )}

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{career.estimatedDuration}</span>
                  <Badge variant={DIFFICULTY_COLORS[career.difficulty]} size="sm">{career.difficulty}</Badge>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {career.coreRiasec.map((r) => (
                    <Badge key={r} variant="primary" size="sm">{r}</Badge>
                  ))}
                  {career.skills.slice(0, 2).map((s) => (
                    <Badge key={s.name} variant="default" size="sm">{s.name}</Badge>
                  ))}
                </div>

                {career.eligibilityRequirements.some((r) => /exam|license|physical|medical|bar|council/i.test(r)) && (
                  <div className="text-[11px] text-amber-700 bg-amber-50 rounded-lg px-2.5 py-1.5 mb-3 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0 text-amber-600" />
                    <span>Separate exam/licensing eligibility applies — verify official rules</span>
                  </div>
                )}

                <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100">
                  <Button variant="primary" size="sm" className="flex-1" onClick={() => navigate(`/careers/${career.id}`)}>
                    Explore Details <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
