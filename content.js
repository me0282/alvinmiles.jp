// Everything Alvin is likely to change lives here.
// Photographs sit in photos/ twice: name.jpg (2200px) and name-s.jpg (1100px).
// size is the width and height of the small file. at is the focal point for cropped views.
const HERO = [
  { id: 'garage', at: '42% 60%', alt: 'Dark Skyline GT-R parked below pit garages' },
  { id: 'golden', at: '50% 0%', alt: 'William Chang leaning on his black Skyline GT-R in evening light' },
  { id: 's13front', at: '50% 60%', alt: 'Blue Silvia low on the tarmac of a back alley' },
  { id: 'alvin-shinjuku', at: '40% 30%', alt: 'Alvin Miles Jr. standing in a neon-lit street in Shinjuku' },
];
const ALVIN = [
  { id: 'alvin-platform', alt: 'Alvin Miles Jr. on a station platform, standing over the airport signs' },
  { id: 'alvin-lola', alt: 'Alvin Miles Jr. in front of a red AE86 in a parking garage' },
  { id: 'alvin-squirtle', alt: 'Alvin Miles Jr. in a blue camouflage jacket holding a Squirtle plush over his face' },
];
const MOMENTS = [
  { id: 'jp-nismo', size: [825, 1100], alt: 'Alvin Miles Jr. holding his camera beside the NISMO sign on a deep red wall' },
  { id: 'jp-phone', size: [733, 1100], alt: 'Alvin Miles Jr. lit by his phone at night, city lights and a blue car blurred behind, at Tatsumi parking area in Tokyo' },
  { id: 'jp-back', size: [825, 1100], alt: 'Alvin Miles Jr. from behind, looking out at tower blocks lit up at night from Tatsumi parking area in Tokyo' },
  { id: 'alvin-bear', alt: 'Alvin Miles Jr. in a Rilakkuma bear suit, holding a Rilakkuma plush' },
];
// Off the page for now: Tokyo nights (TOKYO) and After dark (MEET). They come back with more night shoots.
const TOKYO = [
  { id: 'kabukicho', alt: 'A Kabukicho corner tower at night, stacked with lit signs for bowling, ping pong and a sauna' },
  { id: 'ae86front', alt: 'Red AE86 head-on in a Tokyo parking garage, yellow headlights up' },
  { id: 'isomaru', alt: 'A seafood restaurant glowing on a Tokyo corner at night, two people walking past' },
];
const CARS = [
  { id: 'ae86', size: [825, 1100], en: 'Sprinter Trueno, AE86', ja: 'スプリンタートレノ', alt: 'Red widebody AE86 in a Tokyo parking garage, yellow headlights up' },
  { id: 's13front', size: [1100, 733], en: 'Silvia, S13', ja: 'シルビア', alt: 'Blue Silvia low on the tarmac of a back alley, polished wheels, evening light', more: [
    { id: 's13cabin', size: [880, 1100], en: 'Silvia, S13', ja: 'シルビア', alt: 'Silvia cabin with a suede wheel and red bucket seats' },
    { id: 's13wheel', size: [880, 1100], en: 'Silvia, S13', ja: 'シルビア', alt: 'Polished rear wheel of a blue Silvia, sky reflected in the paint' },
  ] },
  { id: 'nsx', size: [1100, 733], en: 'NSX', ja: 'エヌエスエックス', alt: 'Dark blue NSX side-on at dusk, city skyline behind' },
  { id: 'r34yellow', size: [825, 1100], en: 'Skyline GT-R, R34', ja: 'スカイライン', alt: 'A man kneeling beside a yellow Skyline GT-R in hard shadow' },
  { id: 'advan', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Red and black race Skyline at speed' },
  { id: 'supradock', size: [880, 1100], en: 'GR Supra', ja: 'GRスープラ', alt: 'Silver and lime GR Supra from behind beside stacked containers, sun on the horizon', more: [
    { id: 'suprawheel', size: [880, 1100], en: 'GR Supra', ja: 'GRスープラ', alt: 'Rear wheel and wing of a silver GR Supra in front of a blue container' },
  ] },
  { id: 'z', size: [825, 1100], en: 'Fairlady Z', ja: 'フェアレディZ', alt: 'Blue Z with its engine exposed, outside the GReddy building' },
  { id: 'supra', size: [1100, 733], en: 'Supra', ja: 'スープラ', alt: 'Green Supra with its bonnet up in a bright workshop' },
  { id: 'celica', size: [825, 1100], en: 'Celica GT', ja: 'セリカ', alt: 'Orange Celica GT head-on, friends talking behind it' },
  { id: 's2000mist', size: [1100, 733], en: 'S2000', ja: 'エスニセン', alt: 'J’s Racing S2000 on a misty coast road, tail light glowing red' },
  { id: 'r33sun', size: [1100, 733], en: 'Skyline GT-R, R33', ja: 'スカイライン', alt: 'Silver Skyline GT-R from behind in gold evening light' },
  { id: 's2000', size: [825, 1100], en: 'S2000', ja: 'エスニセン', alt: 'Bright blue S2000 from behind on a city street' },
  { id: 'r32orange', size: [733, 1100], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Orange Skyline GT-R in front of an open pit garage' },
  { id: 'row', size: [1100, 733], en: 'GT-R line-up', ja: 'ジーティーアール', alt: 'A row of GT-Rs in blue, white and yellow' },
  { id: 'r34brick', size: [825, 1100], en: 'Skyline GT-R, R34', ja: 'スカイライン', alt: 'Grey Skyline GT-R parked by a painted brick building' },
  { id: 'wrx', size: [1100, 733], en: 'WRX STI', ja: 'インプレッサ', alt: 'Grey widebody WRX STI against a black wall' },
  { id: 'field', size: [1100, 688], en: 'Impreza WRX STI', ja: 'インプレッサ', alt: 'Blue Impreza in long grass under a burning sky' },
  { id: 'caddy', size: [880, 1100], en: 'Cadillac', ja: 'キャデラック', alt: 'Gold Cadillac low to the floor beneath a glowing grid ceiling', more: [
    { id: 'caddyfin', size: [880, 1100], en: 'Cadillac', ja: 'キャデラック', alt: 'Gold Cadillac wing seen from above, ceiling lines reflected in the paint' },
  ] },
  { id: 'gtrbadge', size: [1100, 825], en: 'GT-R badge', ja: 'ジーティーアール', alt: 'Close view of a GT-R badge on black paint' },
  { id: 'r32black', size: [1100, 733], en: 'Skyline, R32', ja: 'スカイライン', alt: 'Black Skyline R32 in a yard of parked Skylines, a man pointing at it' },
];
// One entry per owner: the portrait stays still, the shoot slides beside it.
const OWNERS = {
  will: { portrait: { id: 'bonnet', size: [825, 1100], alt: 'William Chang sitting on the bonnet of his black Skyline GT-R in a dark workshop' }, shoot: [
  { id: 'r32shop', size: [825, 1100], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Black Skyline GT-R head-on in a workshop, headlights lit, a white coupe on the lift above' },
  { id: 'r32wheel', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Polished wheel and rear quarter of a black Skyline GT-R' },
  { id: 'r32cabin', size: [1100, 733], en: 'Skyline GT-R, R32', ja: 'スカイライン', alt: 'Black Skyline GT-R cabin with bucket seats' },
  { id: 'r32engine', size: [1100, 733], en: 'RB26 engine', ja: 'アールビー26', alt: 'The whole engine bay of the black Skyline GT-R, red cover and carbon catching the sky' },
  { id: 'rb26', size: [1100, 733], en: 'RB26 engine', ja: 'アールビー26', alt: 'Red RB26 engine cover catching low sun under an open bonnet' },
  ] },
  taguchi: { portrait: { id: 'taguchi-peace', size: [619, 1100], alt: 'Kazuya Taguchi in a helmet making two peace signs, above the yellow 180SX seen head-on' }, shoot: [
  { id: 'drift180', size: [1100, 733], alt: 'A yellow 180SX sideways at full smoke, desert hills blurred behind' },
  { id: 'pair180', size: [1100, 733], alt: 'Kazuya Taguchi and Ryusei Masui crouching by the rear wheel of the yellow 180SX' },
  { id: 'taguchi180', size: [1100, 733], alt: 'Kazuya Taguchi with folded arms beside the 180SX, its front bumper missing' },
  { id: 'tripod180', size: [1100, 733], alt: 'Ryusei Masui and Kazuya Taguchi in front of their cars, a phone on a tripod in the foreground' },
  { id: 'blue180', size: [880, 1100], alt: 'A woman in a blue dress and leather jacket leaning on the yellow 180SX' },
  { id: 'parked180', size: [1100, 733], alt: 'The yellow 180SX parked on track, a broken bumper lying beside the tyres' },
  ] },
  // David: waiting for his full set. The photo of him loading the car (tyres) belongs there.
};
const FRIENDS = [
  { id: 'jp-sun', size: [1100, 733], alt: 'A man with grey hair and a black HKS jacket in low golden light, listening to two friends' },
  { id: 'jp-listen', size: [1100, 733], alt: 'A man in a grey hoodie and black coat listening, warm evening sun on his face' },
  { id: 'jp-selfie1', size: [825, 1100], alt: 'Alvin Miles Jr. smiling beside the man in the HKS jacket at Fuji Speedway, camera in hand' },
  { id: 'jp-selfie2', size: [825, 1100], alt: 'Alvin Miles Jr. in a racing helmet beside the man in the grey hoodie, who is waving' },
];
const LONG_BEACH = [
  { id: 'fdtandem', size: [1100, 733], alt: 'A red and black GR86 and a green Silvia sideways together, smoke filling the grandstand behind' },
  { id: 'fdstraight', size: [1100, 733], alt: 'Two cars sliding off the wall under a huge Formula Drift banner, tyre marks across the empty track' },
  { id: 'fdkazuya', size: [880, 1100], alt: 'Kazuya Taguchi from behind, his name and the number 123 on his racing suit' },
  { id: 'fdpair', size: [880, 1100], alt: 'Kazuya Taguchi and another driver in racing suits, side by side under umbrellas' },
  { id: 'fdz', size: [1100, 733], alt: 'A blue Nissan Z at full lock, trailing white smoke past the palm trees' },
  { id: 'fdgrid', size: [1100, 733], alt: 'Drift cars lined up nose to tail, purple and green light in a windscreen' },
  { id: 'fdlaugh', size: [1100, 733], alt: 'Two drivers leaning on an orange and black Silvia, clapping and laughing' },
  { id: 'fdshades', size: [1100, 733], alt: 'A man in round tinted glasses laughing beside a camera' },
  { id: 'drift', size: [1100, 734], en: 'Mustang', ja: 'マスタング', alt: 'Drift Mustang wrapped in tyre smoke' },
  { id: 'mustangdusk', size: [1100, 733], en: 'Mustang', ja: 'マスタング', alt: 'Drift Mustang trailing smoke past the fence, low sun flaring through it' },
];
const TRACK_DAY = [
  { id: 'td-front', size: [1100, 733], alt: 'A black Honda S2000 time attack car, number 18, parked beside its trailer in the desert' },
  { id: 'td-check', size: [880, 1100], alt: 'A man crouching to check the tyre pressure on the black S2000' },
  { id: 'td-wait', size: [733, 1100], alt: 'A man sitting on a cool box between runs, looking into the distance, axle stands at his feet' },
  { id: 'td-talk', size: [880, 1100], alt: 'Two men talking over a binder resting on the rear wing of a black car' },
  { id: 'td-cabin', size: [880, 1100], alt: 'Inside the stripped cabin: roll cage, switches, gear lever and wiring' },
  { id: 'td-helmet', size: [880, 1100], alt: 'A driver in the car raising a gloved hand to a black helmet' },
  { id: 'td-visor', size: [880, 1100], alt: 'Close view through a lifted visor, light breaking into colour across it' },
  { id: 'td-out', size: [1100, 733], alt: 'The black S2000 alone on the paddock, bare hills behind' },
  { id: 'td-rear', size: [880, 1100], alt: 'The black S2000 from behind, its tall wing against distant mountains' },
];
const STUDIO = [
  { id: 'dk-r34', size: [1100, 738], alt: 'White Skyline R34 sedan lit against pure black, mirrored in the floor' },
  { id: 'dk-impul', size: [960, 634], alt: 'Impul Skyline GT-R R32 in profile, its outline drawn by light' },
  { id: 'dk-tommy', size: [960, 634], alt: 'White Tommykaira Skyline R32 from behind, round tail lights glowing' },
  { id: 'dk-vertex', size: [960, 640], alt: 'Black Vertex Silvia S14, only its edges and bronze rivets catching the light' },
  { id: 'dk-js', size: [960, 640], alt: 'J\u2019s Racing S2000 from behind, red light streaking from its tail lamps' },
  { id: 'dk-evo', size: [960, 640], alt: 'White JUN Project Evo X with its headlights on, against black' },
  { id: 'dk-s14', size: [960, 630], alt: 'Silvia S14 from behind, red tail lights and exhaust haze in the dark' },
  { id: 'dk-amuse', size: [960, 634], alt: 'Grey Amuse S2000 with deep blue wheels, against black' },
  { id: 'dk-initiald', size: [960, 634], alt: 'Two panda Sprinter Trueno AE86s facing each other, a tribute to Initial D' },
  { id: 'dk-silvia', size: [960, 646], alt: 'White Silvia S14 from the front, polished wheels shining against black' },
  { id: 'dk-r34rear', size: [1080, 638], alt: 'White Skyline R34 sedan from behind, its round tail lights glowing' },
  { id: 'dk-tommy2', size: [960, 634], alt: 'White Tommykaira Skyline R32 seen from the front and from behind in one picture' },
  { id: 'dk-wrx', size: [960, 634], alt: 'Silver Impreza WRX with its lights on, in front of a large Subaru emblem' },
];
const LITTLE_TOKYO = [
  { id: 'lanterns', size: [733, 1100], alt: 'Red and white paper lanterns strung over a tiled roof under a deep blue sky' },
  { id: 'hama', size: [880, 1100], alt: 'Evening sun on the wooden front of Hama Sushi' },
  { id: 'cats', size: [1100, 733], alt: 'Two beckoning cats, one in a Dodgers mask, and a tanuki in a restaurant window at night' },
  { id: 'dishes', size: [1100, 733], alt: 'A woven tray of small Japanese dishes and spoons for sale' },
  { id: 'kouraku', size: [900, 1200], alt: 'The lit sign of Kouraku glowing on a dark street' },
];
const MEET = [
  { id: 'meet-lineup', alt: 'White Silvias and a silver 180SX parked in a row under car park lights' },
  { id: 'meet-neon', alt: 'A red neon drive-thru sign, two people looking at their phones behind it' },
  { id: 'meet-180', alt: 'Silver convertible with pop-up headlights outside a lit diner, a thin moon above' },
];
const PEOPLE = [
  { id: 'visor', span: 'big', alt: 'A driver lifting the visor of a red helmet' },
  { id: 'jacket', alt: 'A woman showing the printed lining of her jacket beside a GT-R' },
  { id: 'teal', alt: 'Close portrait of a man in a cap against a teal sky' },
  { id: 'seat', alt: 'A woman resting in a Nismo bucket seat' },
  { id: 'cage', span: 'wide', alt: 'A racing driver inside a caged cockpit' },
  { id: 'camera', alt: 'A camera operator with a harness and rig' },
  { id: 'knit', alt: 'A woman in green knitwear looking away' },
  { id: 'hat', alt: 'A woman in a black cowboy hat' },
  { id: 'hands', span: 'wide', alt: 'An older man in a dark jacket telling a story with both hands' },
  { id: 'smile', span: 'wide', alt: 'A silver-haired man smiling in conversation' },
  { id: 'cap', alt: 'A driver in sunglasses and a Yokohama cap' },
  { id: 'golden', alt: 'William Chang leaning on his black Skyline GT-R in evening light' },
  { id: 'jp-beard', alt: 'A bearded man in a cap smiling under the sign of the Fuji Speedway Hotel' },
  { id: 'jp-cap', alt: 'A man in a red cap looking away into the evening sky' },
  { id: 'workshop', alt: 'A man in a beanie studying his phone under a workshop lamp' },
  { id: 'phone', alt: 'A man looking up from his phone in the workshop' },
  { id: 'yellow', span: 'wide', alt: 'A man leaning out of a yellow car, laughing' },
];
const AT_WORK = [
  { id: 'shoot1', alt: 'Alvin Miles Jr. bent over his camera on an empty road, photographing a black Skyline GT-R at sunset' },
  { id: 'shoot2', alt: 'Alvin Miles Jr. photographing the open engine bay of a black Skyline GT-R under a gold and blue sky' },
  { id: 'shoot3', alt: 'Alvin Miles Jr. behind the bonnet of a black Skyline GT-R, camera to his eye' },
];
const YEAR = 2027;
// The page the calendar section opens with.
const FIRST_PAGE = { id: 'cal-2019', size: [1234, 1909], alt: 'October 2019, a page from the first calendar: a black Impul Skyline GT-R from behind, tail lights glowing' };
const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const PAGES = ['r32black', 'garage', 'r33side', 'supra', 'r33r32', 'nsx', 'drift', 'row', 'brake', 'r33sun', 'advan', 'four'];
// Lines taken from Alvin's own calendar pages.
const LINES = [['賢く時間を投資しよう', 'Invest time wisely'], ['大胆不敵になろう', 'Be fearless']];
