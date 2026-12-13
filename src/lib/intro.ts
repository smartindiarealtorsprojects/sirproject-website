/**
 * Intro sequence config.
 * Set `videoSrc` to a future custom-generated brand film (e.g.
 * "/brand/intro.mp4") and the intro will play it instead of the CSS
 * light sequence, keeping the same skip / once-per-session behaviour.
 */
export const introConfig = {
  storageKey: "sir-intro-seen",
  durationMs: 2800,
  videoSrc: null as string | null,
  posterSrc: "/images/hero/hero-dusk-villa.jpg",
};

/**
 * Inline script that runs in <head> before first paint. It marks the
 * document so the intro overlay never flashes for visitors who already
 * saw it this session, or who prefer reduced motion.
 */
export const introGateScript = `(function(){try{var d=document.documentElement;var seen=sessionStorage.getItem('${introConfig.storageKey}');var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var adm=location.pathname.indexOf('/admin')===0;d.setAttribute('data-intro',(seen||rm||adm)?'done':'playing');}catch(e){document.documentElement.setAttribute('data-intro','done');}})();`;
