// Ukrainian typography: non-breaking space after short words and before units, curly apostrophe.
const NB = "\u00a0";
export const t = (s: string): string =>
  s
    .replace(/(\p{L})'(\p{L})/gu, "$1’$2")
    .replace(/(^|[\s«(])(у|в|з|й|і|та|на|до|за|від|про|по|вул\.|ТЦ|ТВК|маг\.|м\.)\s/giu, `$1$2${NB}`)
    .replace(/(\d) (грн|години|року|років)/g, `$1${NB}$2`)
    .replace(/(Щирецька,) (\d)/g, `$1${NB}$2`)
    .replace(/ —/g, `${NB}—`);
