import React, { useEffect, useState } from 'react';
import {
  CV_DOCUMENTS,
  EDUCATION,
  MediaItem,
  RoleTrackId,
  SOCIAL_LINKS,
  TRACKS,
} from './data/portfolioData';

const TRACK_OPTIONS: { id: RoleTrackId; label: string }[] = [
  { id: 'software', label: 'Software Engineer' },
  { id: 'unity', label: 'Unity Developer' },
];

export function App() {
  const [trackId, setTrackId] = useState<RoleTrackId>('software');
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('track') as RoleTrackId | null;
    if (t && TRACKS[t]) setTrackId(t);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const selectTrack = (next: RoleTrackId) => {
    setTrackId(next);
    const url = new URL(window.location.href);
    if (next === 'software') url.searchParams.delete('track');
    else url.searchParams.set('track', next);
    window.history.replaceState({}, '', url.toString());
  };

  const data = TRACKS[trackId];

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <div className="max-w-4xl mx-auto px-6 pt-12 pb-28">
        {/* Header */}
        <header className="pb-6 border-b border-neutral-900 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight uppercase">
                Francisco Moreira
              </h1>
              <span className="text-xs font-mono text-neutral-500">
                · Lisbon, Portugal
              </span>
            </div>
            <p className="text-xs font-mono text-neutral-600 mt-1">
              {data.title}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono shrink-0">
            {TRACK_OPTIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => selectTrack(item.id)}
                className={`uppercase py-1 transition-all ${
                  data.id === item.id
                    ? 'font-bold border-b-2 border-neutral-900 text-neutral-900'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        {/* 01 Profile */}
        <section className="py-7 border-b border-neutral-300 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-3 text-xs font-mono uppercase text-neutral-500">
            01 / Profile
          </div>
          <div className="md:col-span-9">
            <p className="text-sm leading-relaxed text-neutral-800">
              {data.profile}
            </p>
            <div className="mt-4 flex flex-wrap gap-5 text-xs font-mono">
              <a
                href={`${import.meta.env.BASE_URL}${data.cv.filename}`}
                download={data.cv.filename.split('/').pop()}
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline underline-offset-4 hover:text-neutral-600"
              >
                ↓ {data.cv.shortLabel}
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-600"
              >
                GitHub ↗
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-600"
              >
                LinkedIn ↗
              </a>
              {data.id === 'software' ? (
                <a
                  href={SOCIAL_LINKS.homidrive}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-600"
                >
                  homidrive.app ↗
                </a>
              ) : (
                <a
                  href={SOCIAL_LINKS.unityAssetStore}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-600"
                >
                  Asset Store ↗
                </a>
              )}
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="hover:text-neutral-600"
              >
                {SOCIAL_LINKS.email}
              </a>
            </div>
          </div>
        </section>

        {/* 02 Technical Skills */}
        <section className="py-7 border-b border-neutral-300 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-3 text-xs font-mono uppercase text-neutral-500">
            02 / Skills
          </div>
          <div className="md:col-span-9 space-y-2 text-sm">
            {data.skills.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-1"
              >
                <span className="sm:col-span-4 text-xs font-mono text-neutral-500">
                  {row.label}
                </span>
                <span className="sm:col-span-8 text-neutral-900">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Experience */}
        <section className="py-7 border-b border-neutral-300 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-3 text-xs font-mono uppercase text-neutral-500">
            03 / Experience
          </div>
          <div className="md:col-span-9 space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.company}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div className="text-sm font-bold">
                    {exp.company}{' '}
                    <span className="font-normal text-neutral-600">
                      — {exp.role}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-neutral-500">
                    {exp.period}
                  </div>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-600 font-mono">
                  <span>{exp.location}</span>
                  {exp.project && (
                    <>
                      <span>·</span>
                      <a
                        href={exp.project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-900 underline hover:text-neutral-600"
                      >
                        {exp.project.name} ↗
                      </a>
                    </>
                  )}
                  {exp.project?.demoUrl && (
                    <>
                      <span>·</span>
                      <a
                        href={exp.project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-neutral-900 underline hover:text-neutral-600"
                      >
                        Gameplay Trailer ↗
                      </a>
                    </>
                  )}
                </div>

                <ul className="mt-2.5 space-y-1 text-sm text-neutral-800 leading-relaxed">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>— {b}</li>
                  ))}
                </ul>

                {exp.technologies && (
                  <p className="mt-2 text-xs font-mono text-neutral-500">
                    Stack: {exp.technologies}
                  </p>
                )}

                <MediaStrip items={exp.media} onOpen={setActiveMedia} />
              </div>
            ))}
          </div>
        </section>

        {/* 04 Projects */}
        <section className="py-7 border-b border-neutral-300 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-3 text-xs font-mono uppercase text-neutral-500">
            04 / Projects
          </div>
          <div className="md:col-span-9 space-y-8">
            {data.projects.map((proj) => (
              <div key={proj.title}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold hover:underline"
                    >
                      {proj.title} ↗
                    </a>
                    <span className="text-xs text-neutral-600 ml-2">
                      {proj.subtitle}
                    </span>
                  </div>
                  {proj.period && (
                    <span className="text-xs font-mono text-neutral-500 shrink-0">
                      {proj.period}
                    </span>
                  )}
                </div>

                {proj.description && (
                  <p className="mt-1 text-sm text-neutral-800 leading-relaxed">
                    {proj.description}
                  </p>
                )}

                {proj.bullets && (
                  <ul className="mt-2 space-y-1 text-sm text-neutral-800 leading-relaxed">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>— {b}</li>
                    ))}
                  </ul>
                )}

                <MediaStrip items={proj.media} onOpen={setActiveMedia} />
              </div>
            ))}

            {data.id === 'unity' && (
              <div className="pt-2 text-xs font-mono text-neutral-600">
                Additional Unity tools and assets:{' '}
                <a
                  href={SOCIAL_LINKS.unityAssetStore}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-900 underline hover:text-neutral-600"
                >
                  Unity Asset Store portfolio ↗
                </a>
              </div>
            )}
          </div>
        </section>

        {/* 05 Education & CVs */}
        <section className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 text-sm">
          <div className="md:col-span-3 text-xs font-mono uppercase text-neutral-500">
            05 / Education & CVs
          </div>
          <div className="md:col-span-9 flex flex-col sm:flex-row justify-between gap-6">
            <div>
              <div className="font-bold">{EDUCATION.degree}</div>
              <div className="text-xs text-neutral-600 mt-0.5">
                {EDUCATION.institution} ({EDUCATION.period})
              </div>
              {data.id === 'software' && (
                <div className="text-xs text-neutral-600 mt-0.5">
                  {EDUCATION.taNote}
                </div>
              )}
              {data.thesis && (
                <div className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                  Master's thesis — {data.thesis}
                </div>
              )}
              <div className="text-xs text-neutral-600 mt-1">
                {EDUCATION.languages}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-xs font-mono shrink-0">
              <span className="text-neutral-500 uppercase text-[11px]">
                Download PDFs
              </span>
              {Object.values(CV_DOCUMENTS).map((doc) => (
                <a
                  key={doc.id}
                  href={`${import.meta.env.BASE_URL}${doc.filename}`}
                  download={doc.filename.split('/').pop()}
                  target="_blank"
                  rel="noreferrer"
                  className={`hover:underline ${
                    doc.id === data.id
                      ? 'font-bold text-neutral-900'
                      : 'text-neutral-500'
                  }`}
                >
                  ↓ {doc.shortLabel}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Screenshots / Videos */}
      {activeMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveMedia(null)}
        >
          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-xs text-neutral-400 mb-2 px-1 font-mono">
              <span>{activeMedia.caption || ''}</span>
              <button
                onClick={() => setActiveMedia(null)}
                className="text-neutral-300 hover:text-white"
              >
                [ESC / Close ✕]
              </button>
            </div>

            {activeMedia.type === 'image' && (
              <img
                src={activeMedia.src}
                alt={activeMedia.caption || ''}
                className="max-h-[82vh] w-auto rounded border border-white/15 object-contain bg-neutral-950"
              />
            )}

            {activeMedia.type === 'video' && (
              <video
                src={activeMedia.src}
                poster={activeMedia.poster}
                controls
                autoPlay
                loop
                playsInline
                className="max-h-[82vh] w-auto rounded border border-white/15 bg-neutral-950"
              />
            )}

            {activeMedia.type === 'youtube' && (
              <div className="w-full aspect-video rounded overflow-hidden border border-white/15 bg-black">
                <iframe
                  src={`${activeMedia.src}?autoplay=1`}
                  title={activeMedia.caption || 'Gameplay video'}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MediaStrip({
  items,
  onOpen,
}: {
  items?: MediaItem[];
  onOpen: (m: MediaItem) => void;
}) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {items.map((item, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onOpen(item)}
          className="group relative aspect-video overflow-hidden rounded border border-neutral-300 hover:border-neutral-900 bg-neutral-100 text-left transition focus:outline-none"
          title={item.caption || 'Click to expand'}
        >
          {item.type === 'image' && (
            <img
              src={item.src}
              alt={item.caption || ''}
              loading="lazy"
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          )}

          {item.type === 'video' && (
            <>
              <video
                src={item.src}
                poster={item.poster}
                muted
                loop
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                MP4
              </span>
            </>
          )}

          {item.type === 'youtube' && (
            <>
              <img
                src={item.poster}
                alt={item.caption || 'Video'}
                loading="lazy"
                className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition flex items-center justify-center">
                <span className="px-2 py-1 rounded bg-black/85 text-white text-[11px] font-mono border border-white/20">
                  ▶ Gameplay
                </span>
              </div>
            </>
          )}
        </button>
      ))}
    </div>
  );
}

export default App;
