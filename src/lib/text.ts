/** Mise en forme des mois et des cases du bulletin, sans dépendance aux routes (importable depuis les pages). */
import { LANG_TAGS } from '../data/site-config';
import { displayDate } from './format';
type Locale = 'en' | 'es';

export function monthName(ym: string, lang: Locale): string {
  const d = new Date(`${ym}-01T00:00:00Z`);
  return d.toLocaleDateString(LANG_TAGS[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
export function cellText(v: string, lang: Locale): string {
  if (v === 'C') return lang === 'es' ? 'Al día (C)' : 'Current (C)';
  if (v === 'U') return lang === 'es' ? 'No disponible (U)' : 'Unavailable (U)';
  return displayDate(v, LANG_TAGS[lang]);
}


/** « 1 months » → « 1 month » (check-rendu 11) : les textes tirés des données écrivent « ${n} months » et n vaut parfois 1.
 *  Ne touche ni « 21 months » ni « 1.5 months ». Textes servis en HTML statique seulement (jamais un îlot React). */
const SING: Record<string, string> = { months: 'month', years: 'year', days: 'day', weeks: 'week', meses: 'mes', 'años': 'año', 'días': 'día', semanas: 'semana' };
export const singulier = (s: string): string =>
  s.replace(/(?<![\d.,])1([\u00a0 ])(months|years|days|weeks|meses|años|días|semanas)(?![\p{L}])/gu, (_m, sp: string, w: string) => `1${sp}${SING[w]}`);
