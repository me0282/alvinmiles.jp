// Everything Alvin is likely to change lives here.
// Photographs sit in photos/ twice: name.jpg (2200px) and name-s.jpg (1100px).
// size is the width and height of the small file. at is the focal point for cropped views.
const HERO = [
  { id: 'alvin-stairs', at: '50% 58%', alt: 'Alvin Miles sitting on wide steps at night in Odaiba, Tokyo' },
  { id: 'alvin-shinjuku', at: '40% 30%', alt: 'Alvin Miles standing in a neon-lit street in Shinjuku' },
  { id: 'garage', at: '42% 60%', alt: 'Dark Skyline GT-R parked below pit garages' },
  { id: 'eyes', at: '68% 42%', alt: 'A driver looking out through an open helmet' },
];
const ALVIN = [
  { id: 'alvin-platform', alt: 'Alvin Miles on a station platform, standing over the airport signs' },
  { id: 'alvin-lola', alt: 'Alvin Miles in front of a red AE86 in a parking garage' },
  { id: 'alvin-squirtle', alt: 'Alvin Miles in a blue camouflage jacket holding a Squirtle plush over his face' },
];
const TOKYO = [
  { id: 'kabukicho', alt: 'A Kabukicho corner tower at night, stacked with lit signs for bowling, ping pong and a sauna' },
  { id: 'ae86front', alt: 'Red AE86 head-on in a Tokyo parking garage, yellow headlights up' },
  { id: 'isomaru', alt: 'A seafood restaurant glowing on a Tokyo corner at night, two people walking past' },
];
const CARS = [
  { id: 'ae86', size: [825, 1100], en: 'Sprinter Trueno, AE86', ja: 'スプリンタートレノ', alt: 'Red widebody AE86 in a Tokyo parking garage, yellow headlights up' },
  { id: 'r32shop', size: [825, 1100], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Black Skyline GT-R head-on in a workshop, headlights lit, a white coupe on the lift above' },
  { id: 'rb26', size: [1100, 733], en: 'RB26 engine', ja: 'アールビー26', alt: 'Red RB26 engine cover catching low sun under an open bonnet' },
  { id: 'nsx', size: [1100, 733], en: 'NSX', ja: 'エヌエスエックス', alt: 'Dark blue NSX side-on at dusk, city skyline behind' },
  { id: 'r34yellow', size: [825, 1100], en: 'Skyline GT-R, R34', ja: 'スカイライン', alt: 'A man kneeling beside a yellow Skyline GT-R in hard shadow' },
  { id: 'advan', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Red and black race Skyline at speed' },
  { id: 'z', size: [825, 1100], en: 'Fairlady Z', ja: 'フェアレディZ', alt: 'Blue Z with its engine exposed, outside the GReddy building' },
  { id: 'gtrbadge', size: [1100, 825], en: 'GT-R badge', ja: 'ジーティーアール', alt: 'Close view of a GT-R badge on black paint' },
  { id: 'supra', size: [1100, 733], en: 'Supra', ja: 'スープラ', alt: 'Green Supra with its bonnet up in a bright workshop' },
  { id: 'celica', size: [825, 1100], en: 'Celica GT', ja: 'セリカ', alt: 'Orange Celica GT head-on, friends talking behind it' },
  { id: 'r33sun', size: [1100, 733], en: 'Skyline GT-R, R33', ja: 'スカイライン', alt: 'Silver Skyline GT-R from behind in gold evening light' },
  { id: 's2000', size: [825, 1100], en: 'S2000', ja: 'エスニセン', alt: 'Bright blue S2000 from behind on a city street' },
  { id: 'r32wheel', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Polished wheel and rear quarter of a black Skyline GT-R' },
  { id: 'drift', size: [1100, 734], en: 'Mustang', ja: 'マスタング', alt: 'Drift Mustang wrapped in tyre smoke' },
  { id: 'r32orange', size: [733, 1100], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Orange Skyline GT-R in front of an open pit garage' },
  { id: 'row', size: [1100, 733], en: 'GT-R line-up', ja: 'ジーティーアール', alt: 'A row of GT-Rs in blue, white and yellow' },
  { id: 'r34brick', size: [825, 1100], en: 'Skyline GT-R, R34', ja: 'スカイライン', alt: 'Grey Skyline GT-R parked by a painted brick building' },
  { id: 'r32cabin', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Black Skyline GT-R cabin with bucket seats' },
  { id: 'wrx', size: [1100, 733], en: 'WRX STI', ja: 'インプレッサ', alt: 'Grey widebody WRX STI against a black wall' },
  { id: 'field', size: [1100, 688], en: 'Impreza WRX STI', ja: 'インプレッサ', alt: 'Blue Impreza in long grass under a burning sky' },
];
const PEOPLE = [
  { id: 'visor', span: 'big', alt: 'A driver lifting the visor of a red helmet' },
  { id: 'bonnet', alt: 'A man sitting on the bonnet of a black Skyline GT-R in a dark workshop' },
  { id: 'jacket', alt: 'A woman showing the printed lining of her jacket beside a GT-R' },
  { id: 'teal', alt: 'Close portrait of a man in a cap against a teal sky' },
  { id: 'seat', alt: 'A woman resting in a Nismo bucket seat' },
  { id: 'cage', span: 'wide', alt: 'A racing driver inside a caged cockpit' },
  { id: 'camera', alt: 'A camera operator with a harness and rig' },
  { id: 'knit', alt: 'A woman in green knitwear looking away' },
  { id: 'hat', alt: 'A woman in a black cowboy hat' },
  { id: 'tyres', alt: 'A mechanic unloading a car, low sun behind' },
  { id: 'yellow', span: 'wide', alt: 'A man leaning out of a yellow car, laughing' },
  { id: 'cap', alt: 'A driver in sunglasses and a Yokohama cap' },
  { id: 'golden', alt: 'A man leaning on a black Skyline GT-R in evening light' },
  { id: 'workshop', alt: 'A man in a beanie studying his phone under a workshop lamp' },
  { id: 'phone', alt: 'A man looking up from his phone in the workshop' },
];
const AT_WORK = [
  { id: 'shoot1', alt: 'Alvin Miles bent over his camera on an empty road, photographing a black Skyline GT-R at sunset' },
  { id: 'shoot2', alt: 'Alvin Miles photographing the open engine bay of a black Skyline GT-R under a gold and blue sky' },
  { id: 'shoot3', alt: 'Alvin Miles behind the bonnet of a black Skyline GT-R, camera to his eye' },
];
const SELFIES = [
  { id: 'alvin-selfie1', alt: 'Alvin Miles in the car, headphones round his neck and flowers on his cap' },
  { id: 'alvin-selfie2', alt: 'Alvin Miles in the car in clear glasses, a grey hoodie and a black jacket' },
];
const YEAR = 2027;
const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const PAGES = ['r32black', 'garage', 'r33side', 'supra', 'r33r32', 'nsx', 'drift', 'row', 'brake', 'r33sun', 'advan', 'four'];
// Lines taken from Alvin's own calendar pages.
const LINES = [['賢く時間を投資しよう', 'Invest time wisely'], ['大胆不敵になろう', 'Be fearless']];
