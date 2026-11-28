// instruments.js — instrumentos e afinações (somente dados).
// courses: ordem da corda/par mais grave → mais aguda; notes em notação científica.
// bass: regra do baixo usada pelo gerador (voicings.js):
//   'pitch'  → a nota mais grave que soa precisa ser o baixo pedido (violão);
//   'course' → vale a nota grave do par mais grave tocado; em acordes sem barra
//              também aceita a 5ª no baixo (idiomático na viola: E = 00000 no Cebolão em Mi);
//   'free'   → afinação reentrante: só acordes com barra exigem o baixo na corda mais grossa tocada.
// muteCost: custo de ranking por corda/par não tocado (padrão 0,5).

const pairs = (labels, notes) => notes.map((n, i) => ({ label: labels[i], notes: n.split('+') }));
const VIOLAO_CORDAS = ['6ª', '5ª', '4ª', '3ª', '2ª', '1ª'];
const six = notes => notes.split(' ').map((n, i) => ({ label: VIOLAO_CORDAS[i], notes: [n] }));
const VIOLA_PARES = ['5º par', '4º par', '3º par', '2º par', '1º par'];

export const INSTRUMENTS = {
  violao: {
    id: 'violao',
    name: 'Violão',
    strings: 6,
    frets: 12,
    bass: 'pitch',
    tunings: {
      padrao: { name: 'Padrão (E A D G B E)', short: 'Padrão', courses: six('E2 A2 D3 G3 B3 E4') },
      // Afinações alternativas: os acordes são gerados na altura real (o diagrama mostra o que soa).
      meioTom: { name: 'Meio tom abaixo (Eb Ab Db Gb Bb Eb)', short: 'Meio tom ↓', courses: six('D#2 G#2 C#3 F#3 A#3 D#4'), note: 'o diagrama mostra onde o acorde soa: o desenho de Mi (022100) aqui soa Mib' },
      umTom: { name: 'Um tom abaixo (D G C F A D)', short: 'Um tom ↓', courses: six('D2 G2 C3 F3 A3 D4'), note: 'o diagrama mostra onde o acorde soa: o desenho de Mi (022100) aqui soa Ré' },
      dropD: { name: 'Drop D (D A D G B E)', short: 'Drop D', courses: six('D2 A2 D3 G3 B3 E4') },
      duploDropD: { name: 'Double Drop D (D A D G B D)', short: 'Double Drop D', courses: six('D2 A2 D3 G3 B3 D4') },
      dropC: { name: 'Drop C (C G C F A D)', short: 'Drop C', courses: six('C2 G2 C3 F3 A3 D4'), note: 'é o Drop D um tom abaixo' },
      dadgad: { name: 'DADGAD (D A D G A D)', short: 'DADGAD', courses: six('D2 A2 D3 G3 A3 D4') },
      abertaD: { name: 'Aberta em Ré (D A D F# A D)', short: 'Aberta Ré', courses: six('D2 A2 D3 F#3 A3 D4') },
      abertaDm: { name: 'Aberta em Ré menor (D A D F A D)', short: 'Aberta Rém', courses: six('D2 A2 D3 F3 A3 D4') },
      abertaG: { name: 'Aberta em Sol (D G D G B D)', short: 'Aberta Sol', courses: six('D2 G2 D3 G3 B3 D4') },
      abertaE: { name: 'Aberta em Mi (E B E G# B E)', short: 'Aberta Mi', courses: six('E2 B2 E3 G#3 B3 E4') },
      abertaA: { name: 'Aberta em Lá (E A E A C# E)', short: 'Aberta Lá', courses: six('E2 A2 E3 A3 C#4 E4') },
      abertaC: { name: 'Aberta em Dó (C G C G C E)', short: 'Aberta Dó', courses: six('C2 G2 C3 G3 C4 E4') },
    },
  },
  viola: {
    id: 'viola',
    name: 'Viola Caipira',
    strings: 10,
    frets: 12,
    bass: 'course',
    muteCost: 2,   // abafar pares é menos idiomático que no violão
    tunings: {
      cebolaoMi: { name: 'Cebolão em Mi', short: 'Cebolão Mi', courses: pairs(VIOLA_PARES, ['B2+B3', 'E3+E4', 'G#3+G#4', 'B3+B3', 'E4+E4']) },
      cebolaoRe: { name: 'Cebolão em Ré', short: 'Cebolão Ré', courses: pairs(VIOLA_PARES, ['A2+A3', 'D3+D4', 'F#3+F#4', 'A3+A3', 'D4+D4']) },
      rioAbaixo: { name: 'Rio Abaixo (Sol)', short: 'Rio Abaixo', courses: pairs(VIOLA_PARES, ['G2+G3', 'D3+D4', 'G3+G4', 'B3+B3', 'D4+D4']) },
      boiadeira: { name: 'Boiadeira', short: 'Boiadeira', courses: pairs(VIOLA_PARES, ['G2+G3', 'D3+D4', 'A3+A4', 'D4+D4', 'F#4+F#4']) },
    },
  },
  ukulele: {
    id: 'ukulele',
    name: 'Ukulele',
    strings: 4,
    frets: 12,
    bass: 'free',
    muteCost: 4,   // no ukulele quase sempre se tocam as 4 cordas
    tunings: {
      highG: {
        name: 'High-G (G C E A)',
        short: 'High-G',
        courses: [
          { label: '4ª', notes: ['G4'] },
          { label: '3ª', notes: ['C4'] },
          { label: '2ª', notes: ['E4'] },
          { label: '1ª', notes: ['A4'] },
        ],
      },
    },
  },
};

export const DEFAULT_INSTRUMENT = 'violao';
export const DEFAULT_TUNING = 'padrao';
