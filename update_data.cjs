const fs = require('fs');
let data = fs.readFileSync('src/data.ts', 'utf8');
const mappings = {
  'WOMEN-01': '/images/whisper_regular.webp',
  'WOMEN-02': '/images/whisper_xl_pad.webp',
  'WOMEN-03': '/images/overnight_pad.webp',
  'WOMEN-04': '/images/tampax.webp',
  'WOMEN-05': '/images/heating_patch.webp',
  'WOMEN-06': '/images/menstrual_cup.webp',
  'PREG-01': '/images/preganews.webp',
  'PREG-02': '/images/ovulation_strip.webp',
  'SEX-01': '/images/durex_extra_condom.webp',
  'SEX-02': '/images/durex_strawberry.webp',
  'SEX-03': '/images/manforce_chocolate.webp',
  'SEX-04': '/images/durex_play_lube.webp',
  'HYG-01': '/images/himalaya_wipes_real.webp',
  'HYG-02': '/images/tissue_pack.webp',
  'AID-01': '/images/bandaid_real.webp',
  'AID-02': '/images/antiseptic_wipe.webp',
  'AID-03': '/images/gauze_pad.webp',
  'AID-04': '/images/soframycin_cream.webp',
  'NUT-01': '/images/glucose_tablets.webp',
  'TRAV-01': '/images/disposable_razor.webp',
  'TRAV-02': '/images/hand_sanitizer.webp',
  'BAG-01': '/images/brown_bag.webp'
};

for (const [id, url] of Object.entries(mappings)) {
  const regex = new RegExp(`(idCode:\\s*'${id}',[\\s\\S]*?imageEmoji:\\s*'.*?',)`, 'g');
  data = data.replace(regex, `$1\n    imageUrl: '${url}',`);
}

fs.writeFileSync('src/data.ts', data);
