import { useEffect, useState } from "react";
import { t } from "../lib/i18n";
import { ArrowUpRight, Film, Play } from "lucide-react";
import { parseVideoCatalog, VIDEO_LANGUAGES } from "../data/videoCatalog";
import type { CommercialVideo } from "../data/videoCatalog";
import "./CommercialVideos.css";

function VideoCard({ video }: { video: CommercialVideo }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <article className="commercial-video-card">
      <div className="commercial-video-frame">
        {failed ? (
          <div className="commercial-video-fallback" role="status">
            <Film aria-hidden="true" />
            <p>{t("No se pudo reproducir este video.", "This video could not be played.", "Dieses Video konnte nicht abgespielt werden.")}</p>
            <a href={video.videoUrl} target="_blank" rel="noopener noreferrer">{t("Abrir video ", "Open video ", "Video öffnen ")}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        ) : playing ? (
          <video controls playsInline autoPlay preload="none" poster={video.posterUrl}
            aria-label={video.title} lang={video.language} onError={() => setFailed(true)}>
            <source src={video.videoUrl} />
            {video.captionsUrl && <track kind="captions" src={video.captionsUrl} srcLang={video.language} label={VIDEO_LANGUAGES[video.language]} />}
            {t("Tu navegador no admite la reproducción de video.", "Your browser does not support video playback.", "Ihr Browser unterstützt keine Videowiedergabe.")}
          </video>
        ) : (
          <button className="commercial-video-play" type="button" onClick={() => setPlaying(true)} aria-label={t(`Reproducir: ${video.title}`, `Play: ${video.title}`, `Abspielen: ${video.title}`)}>
            {video.posterUrl && <img src={video.posterUrl} width="640" height="360" alt="" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} />}
            <span className="commercial-video-play-icon"><Play fill="currentColor" aria-hidden="true" /></span>
          </button>
        )}
      </div>
      <div className="commercial-video-copy">
        <span className="tiny-label" lang={video.language}>{VIDEO_LANGUAGES[video.language]}</span>
        <h3 lang={video.language}>{video.title}</h3>
        <p lang={video.language}>{video.description}</p>
      </div>
    </article>
  );
}

export default function CommercialVideos() {
  const [videos, setVideos] = useState<CommercialVideo[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/videos/catalog.json", { signal: controller.signal, cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Catálogo no disponible");
        return response.json();
      })
      .then((data: unknown) => { if (!controller.signal.aborted) setVideos(parseVideoCatalog(data)); })
      .catch(() => { /* An empty or unavailable catalog never obstructs the commercial home. */ });
    return () => controller.abort();
  }, []);
  if (videos.length === 0) return null;
  return (
    <section id="videos" className="web-section commercial-video-section" aria-labelledby="commercial-videos-title">
      <div className="wrap">
        <div className="section-heading">
          <div><p className="eyebrow">{t("BR DIGITAL SYSTEM · EN VIDEO", "BR DIGITAL SYSTEM · ON VIDEO", "BR DIGITAL SYSTEM · IM VIDEO")}</p><h2 id="commercial-videos-title">{t("Conoce lo que podemos hacer por tu negocio.", "Discover what we can do for your business.", "Entdecken Sie, was wir für Ihr Unternehmen tun können.")}</h2></div>
          <p>{t("Descubre nuestras soluciones y cómo trabajamos, en videos breves.", "Explore our solutions and how we work in short videos.", "Entdecken Sie unsere Lösungen und Arbeitsweise in kurzen Videos.")}</p>
        </div>
        <div className="commercial-video-grid">{videos.map((video) => <VideoCard key={video.id + video.publishedAt} video={video} />)}</div>
        <a className="button primary" href="#cotizar-proyecto">{t("Conversemos sobre tu proyecto ", "Let’s discuss your project ", "Sprechen wir über Ihr Projekt ")}<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
