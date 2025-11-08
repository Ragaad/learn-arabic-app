import { ArabicLetter } from './types';

// NOTE: Sound URLs are placeholders and should be replaced with actual audio files.
// Using a public GitHub repo for educational Arabic sounds for demonstration.
const soundBaseUrl = 'https://raw.githubusercontent.com/Nouras96/arabic-alphabet-app/main/assets/sounds/';

export const ARABIC_ALPHABET: ArabicLetter[] = [
  { letter: 'أ', name: 'ألف', exampleWord: 'أَسَدٌ', imageUrl: 'https://i.imgur.com/8ETc34L.png', soundUrl: `${soundBaseUrl}alif.mp3` },
  { letter: 'ب', name: 'باء', exampleWord: 'بَطَّةٌ', imageUrl: 'https://i.imgur.com/k24m3d3.png', soundUrl: `${soundBaseUrl}baa.mp3` },
  { letter: 'ت', name: 'تاء', exampleWord: 'تُفَّاحَةٌ', imageUrl: 'https://i.imgur.com/qF8r1fR.png', soundUrl: `${soundBaseUrl}taa.mp3` },
  { letter: 'ث', name: 'ثاء', exampleWord: 'ثَعْلَبٌ', imageUrl: 'https://i.imgur.com/eZzSoiA.png', soundUrl: `${soundBaseUrl}thaa.mp3` },
  { letter: 'ج', name: 'جيم', exampleWord: 'جَمَلٌ', imageUrl: 'https://i.imgur.com/eXjY7Mh.png', soundUrl: `${soundBaseUrl}jiim.mp3` },
  { letter: 'ح', name: 'حاء', exampleWord: 'حِصَانٌ', imageUrl: 'https://i.imgur.com/Mqvq1zO.png', soundUrl: `${soundBaseUrl}haa.mp3` },
  { letter: 'خ', name: 'خاء', exampleWord: 'خَرُوفٌ', imageUrl: 'https://i.imgur.com/y1v2Yn0.png', soundUrl: `${soundBaseUrl}khaa.mp3` },
  { letter: 'د', name: 'دال', exampleWord: 'دِيكٌ', imageUrl: 'https://i.imgur.com/7dYmmyP.png', soundUrl: `${soundBaseUrl}daal.mp3` },
  { letter: 'ذ', name: 'ذال', exampleWord: 'ذُرَةٌ', imageUrl: 'https://i.imgur.com/3Z6S6l3.png', soundUrl: `${soundBaseUrl}dhaal.mp3` },
  { letter: 'ر', name: 'راء', exampleWord: 'رُمَّانٌ', imageUrl: 'https://i.imgur.com/9C0eA0e.png', soundUrl: `${soundBaseUrl}raa.mp3` },
  { letter: 'ز', name: 'زاي', exampleWord: 'زَرَافَةٌ', imageUrl: 'https://i.imgur.com/jW4pW8x.png', soundUrl: `${soundBaseUrl}zay.mp3` },
  { letter: 'س', name: 'سين', exampleWord: 'سَمَكَةٌ', imageUrl: 'https://i.imgur.com/J3t5h4p.png', soundUrl: `${soundBaseUrl}siin.mp3` },
  { letter: 'ش', name: 'شين', exampleWord: 'شَمْسٌ', imageUrl: 'https://i.imgur.com/9oN4d9e.png', soundUrl: `${soundBaseUrl}shiin.mp3` },
  { letter: 'ص', name: 'صاد', exampleWord: 'صَارُوخٌ', imageUrl: 'https://i.imgur.com/2U5V32y.png', soundUrl: `${soundBaseUrl}saad.mp3` },
  { letter: 'ض', name: 'ضاد', exampleWord: 'ضِفْدَعٌ', imageUrl: 'https://i.imgur.com/c4h5t4S.png', soundUrl: `${soundBaseUrl}daad.mp3` },
  { letter: 'ط', name: 'طاء', exampleWord: 'طَائِرَةٌ', imageUrl: 'https://i.imgur.com/N6wT2Yg.png', soundUrl: `${soundBaseUrl}tah.mp3` },
  { letter: 'ظ', name: 'ظاء', exampleWord: 'ظَرْفٌ', imageUrl: 'https://i.imgur.com/b1Q8X7d.png', soundUrl: `${soundBaseUrl}zah.mp3` },
  { letter: 'ع', name: 'عين', exampleWord: 'عُصْفُورٌ', imageUrl: 'https://i.imgur.com/1G6Z8zE.png', soundUrl: `${soundBaseUrl}ayn.mp3` },
  { letter: 'غ', name: 'غين', exampleWord: 'غَيْمَةٌ', imageUrl: 'https://i.imgur.com/4W6G8Z2.png', soundUrl: `${soundBaseUrl}ghayn.mp3` },
  { letter: 'ف', name: 'فاء', exampleWord: 'فِيلٌ', imageUrl: 'https://i.imgur.com/i9J1p1s.png', soundUrl: `${soundBaseUrl}faa.mp3` },
  { letter: 'ق', name: 'قاف', exampleWord: 'قِطَارٌ', imageUrl: 'https://i.imgur.com/V7R9b6W.png', soundUrl: `${soundBaseUrl}qaaf.mp3` },
  { letter: 'ك', name: 'كاف', exampleWord: 'كَلْبٌ', imageUrl: 'https://i.imgur.com/3J3q2pC.png', soundUrl: `${soundBaseUrl}kaaf.mp3` },
  { letter: 'ل', name: 'لام', exampleWord: 'لَيْمُونٌ', imageUrl: 'https://i.imgur.com/hY4z6y5.png', soundUrl: `${soundBaseUrl}laam.mp3` },
  { letter: 'م', name: 'ميم', exampleWord: 'مَوْزٌ', imageUrl: 'https://i.imgur.com/8Q9Z3j5.png', soundUrl: `${soundBaseUrl}miim.mp3` },
  { letter: 'ن', name: 'نون', exampleWord: 'نَجْمَةٌ', imageUrl: 'https://i.imgur.com/l5J0p4Z.png', soundUrl: `${soundBaseUrl}nuun.mp3` },
  { letter: 'هـ', name: 'هاء', exampleWord: 'هِلَالٌ', imageUrl: 'https://i.imgur.com/1Z1z0fM.png', soundUrl: `${soundBaseUrl}ha.mp3` },
  { letter: 'و', name: 'واو', exampleWord: 'وَرْدَةٌ', imageUrl: 'https://i.imgur.com/P4W4b3x.png', soundUrl: `${soundBaseUrl}waw.mp3` },
  { letter: 'ي', name: 'ياء', exampleWord: 'يَدٌ', imageUrl: 'https://i.imgur.com/j4G1l7T.png', soundUrl: `${soundBaseUrl}yaa.mp3` },
];
