import { MapPin } from 'lucide-react';
import type { ExecutiveProfile } from '../../data/teamData';

interface ExecutiveProfileCardProps {
  profile: ExecutiveProfile;
  dark?: boolean;
}

export function ExecutiveProfileCard({ profile, dark = false }: ExecutiveProfileCardProps) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-lg border p-6 transition-all duration-300 sm:p-7 ${
        dark
          ? 'border-white/15 bg-white/[0.04] hover:border-royal-300/40 hover:bg-white/[0.08]'
          : 'border-silver-200 bg-white shadow-editorial hover:border-royal-400/50 hover:shadow-editorial-lg'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-gradient-to-br ${profile.accentTone} font-display text-lg font-bold tracking-tight text-white shadow-sm transition-transform duration-300 group-hover:scale-105`}
          >
            {profile.initials}
          </div>
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
              dark ? 'text-ice-200' : 'text-royal-600'
            }`}
          >
            {profile.tenure}
          </span>
        </div>

        <h3
          className={`mt-5 font-display text-xl font-bold ${
            dark ? 'text-white' : 'text-midnight-900'
          }`}
        >
          {profile.name}
        </h3>
        <p className={`mt-1 text-sm font-semibold ${dark ? 'text-royal-300' : 'text-royal-600'}`}>
          {profile.role}
        </p>

        <div
          className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${
            dark ? 'text-silver-300' : 'text-silver-500'
          }`}
        >
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-royal-400" aria-hidden="true" />
            {profile.location}
          </span>
          <span>·</span>
          <span>{profile.credentials}</span>
        </div>

        <p
          className={`mt-4 text-sm leading-relaxed ${
            dark ? 'text-silver-300' : 'text-slate-600'
          }`}
        >
          {profile.bio}
        </p>
      </div>

      <div
        className={`mt-6 flex flex-wrap gap-2 border-t pt-4 ${
          dark ? 'border-white/10' : 'border-silver-200'
        }`}
      >
        {profile.focusAreas.map((area) => (
          <span
            key={area}
            className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold ${
              dark
                ? 'border border-white/15 bg-white/[0.06] text-ice-100'
                : 'bg-ice-50 text-midnight-800'
            }`}
          >
            {area}
          </span>
        ))}
      </div>
    </article>
  );
}
