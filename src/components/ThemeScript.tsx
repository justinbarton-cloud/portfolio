import { DEFAULT_THEME, SEASONS, seasonJs, themeCss, themes } from '../../content/themes'

/*
 * The tokens as a stylesheet, and the few lines that pick a theme and a mode
 * before the first paint, so a dark page never flashes light. A shared link
 * (?theme=, ?mode=) wins, then this browser's last choice, then the defaults.
 * Mode "auto" follows the system, except in a theme that's dark by default,
 * which is every theme since 2026-11-18. So a first visit is dark, and a
 * visitor who picks light keeps light.
 * It also sets data-season from today's date, which Season reads, or from
 * ?season= on a shared link. A browser that chose Fall before Season
 * existed gets Season, which is fall until December 21.
 * It only ever sets data-theme, data-mode and data-season on <html>.
 */
export const THEME_KEY = 'jb-portfolio:theme'
export const MODE_KEY = 'jb-portfolio:mode'

export function ThemeScript() {
  const darkByNature = JSON.stringify(Object.fromEntries(themes.map((t) => [t.id, t.defaultMode === 'dark'])))
  const js = `(function(){try{var D=${darkByNature},d=document.documentElement,q=new URLSearchParams(location.search);
var t=q.get('theme');if(t==='fall')t='season';if(!(t in D)){t=localStorage.getItem('${THEME_KEY}');if(t==='fall')t='season';if(!(t in D))t='${DEFAULT_THEME}'}
var s=q.get('season');if(${JSON.stringify(SEASONS)}.indexOf(s)<0)s=(${seasonJs})(new Date());d.dataset.season=s;
var m=q.get('mode')||localStorage.getItem('${MODE_KEY}')||'auto';
var r=m==='light'||m==='dark'?m:(D[t]||matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
d.dataset.theme=t;d.dataset.mode=r;d.dataset.modePref=m}catch(e){}})()`
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
      <script dangerouslySetInnerHTML={{ __html: js }} />
    </>
  )
}
