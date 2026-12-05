// Czasy słów zwrócone przez ElevenLabs (model eleven_v4, głos "Paweł głos do reklam KM").
// Dwa ujęcia tego samego tekstu: "a" i "b". Sekundy od początku nagrania.

export type Word = { text: string; start: number; end: number };
export type Take = "a" | "b";

const w = (text: string, start: number, end: number): Word => ({
  text,
  start,
  end,
});

const TAKE_A: Word[] = [
  w("Jeszcze", 0.16, 0.4),
  w("tydzień", 0.48, 0.8),
  w("temu", 0.88, 1.2),
  w("ten", 1.28, 1.44),
  w("profil", 1.52, 1.84),
  w("obserwowało", 1.92, 2.48),
  w("niecałe", 2.56, 2.88),
  w("200", 2.96, 3.28),
  w("osób.", 3.44, 3.867),
  w("A", 4.32, 4.4),
  w("dzisiaj?", 4.48, 5.16),
  w("Moje", 5.36, 5.52),
  w("treści", 5.6, 5.92),
  w("śledzi", 6.0, 6.24),
  w("ponad", 6.32, 6.56),
  w("700.", 6.64, 7.36),
  w("Szczerze...", 8.229, 9.12),
  w("nie", 9.2, 9.28),
  w("spodziewałem", 9.36, 9.84),
  w("się", 9.92, 10.053),
  w("tego.", 10.107, 10.64),
  w("I", 10.68, 10.72),
  w("strasznie", 10.8, 11.28),
  w("mnie", 11.333, 11.44),
  w("to", 11.48, 11.52),
  w("motywuje,", 11.6, 12.053),
  w("żeby", 12.107, 12.24),
  w("wrzucać", 12.28, 12.64),
  w("takich", 12.693, 12.88),
  w("treści", 12.96, 13.28),
  w("jeszcze", 13.36, 13.6),
  w("więcej.", 13.68, 14.56),
  w("Dziękuję", 14.6, 14.96),
  w("każdemu,", 15.04, 15.493),
  w("kto", 15.52, 15.6),
  w("tu", 15.68, 15.76),
  w("jest.", 15.84, 16.18),
  w("I", 16.912, 16.96),
  w("mam", 17.04, 17.2),
  w("jedną", 17.24, 17.44),
  w("prośbę.", 17.52, 18.32),
  w("Napisz", 18.4, 18.667),
  w("mi", 18.693, 18.72),
  w("w", 18.8, 18.84),
  w("komentarzu,", 18.88, 19.44),
  w("czym", 19.48, 19.6),
  w("się", 19.68, 19.8),
  w("zajmujesz.", 19.84, 20.56),
  w("Po", 20.6, 20.64),
  w("prostu", 20.72, 21.04),
  w("chcę", 21.12, 21.28),
  w("wiedzieć,", 21.36, 21.733),
  w("dla", 21.76, 21.88),
  w("kogo", 21.92, 22.16),
  w("to", 22.2, 22.24),
  w("nagrywam.", 22.32, 23.04),
];

const TAKE_B: Word[] = [
  w("Jeszcze", 0.08, 0.4),
  w("tydzień", 0.48, 0.8),
  w("temu", 0.88, 1.12),
  w("ten", 1.2, 1.36),
  w("profil", 1.44, 1.76),
  w("obserwowało", 1.84, 2.48),
  w("niecałe", 2.6, 2.88),
  w("200", 2.96, 3.36),
  w("osób.", 3.44, 3.952),
  w("A", 4.36, 4.4),
  w("dzisiaj?", 4.48, 5.16),
  w("Moje", 5.36, 5.52),
  w("treści", 5.6, 5.92),
  w("śledzi", 5.96, 6.24),
  w("ponad", 6.32, 6.56),
  w("700.", 6.64, 7.44),
  w("Szczerze...", 8.387, 9.28),
  w("nie", 9.32, 9.36),
  w("spodziewałem", 9.44, 10.0),
  w("się", 10.04, 10.12),
  w("tego.", 10.16, 10.48),
  w("I", 10.88, 10.96),
  w("strasznie", 11.04, 11.48),
  w("mnie", 11.52, 11.6),
  w("to", 11.68, 11.76),
  w("motywuje,", 11.84, 12.28),
  w("żeby", 12.32, 12.48),
  w("wrzucać", 12.52, 12.84),
  w("takich", 12.88, 13.12),
  w("treści", 13.2, 13.44),
  w("jeszcze", 13.52, 13.84),
  w("więcej.", 13.96, 14.56),
  w("Dziękuję", 14.8, 15.12),
  w("każdemu,", 15.2, 15.68),
  w("kto", 15.72, 15.84),
  w("tu", 15.88, 15.92),
  w("jest.", 16.0, 16.4),
  w("I", 17.072, 17.12),
  w("mam", 17.2, 17.36),
  w("jedną", 17.4, 17.6),
  w("prośbę.", 17.68, 18.16),
  w("Napisz", 18.56, 18.84),
  w("mi", 18.88, 18.92),
  w("w", 18.96, 19.0),
  w("komentarzu,", 19.04, 19.6),
  w("czym", 19.64, 19.76),
  w("się", 19.8, 19.92),
  w("zajmujesz.", 19.973, 20.6),
  w("Po", 20.72, 20.8),
  w("prostu", 20.88, 21.12),
  w("chcę", 21.2, 21.36),
  w("wiedzieć,", 21.4, 21.76),
  w("dla", 21.8, 21.88),
  w("kogo", 21.92, 22.08),
  w("to", 22.16, 22.24),
  w("nagrywam.", 22.28, 23.04),
];

export const TAKES: Record<Take, Word[]> = { a: TAKE_A, b: TAKE_B };

// Cisza po ostatnim słowie, żeby końcówka nie urywała się w pół oddechu.
export const TAIL_SECONDS = 1.4;

export const voiceDuration = (take: Take): number => {
  const words = TAKES[take];
  return words[words.length - 1].end;
};

const startOf = (words: Word[], text: string, nth = 0): number => {
  const hits = words.filter((x) => x.text === text);
  const hit = hits[nth];
  if (!hit) {
    throw new Error(`Brak słowa "${text}" (#${nth}) w nagraniu`);
  }
  return hit.start;
};

// Momenty, do których podpięta jest animacja (w sekundach).
export const cues = (take: Take) => {
  const words = TAKES[take];
  return {
    today: startOf(words, "A"),
    count: startOf(words, "ponad"),
    seven: startOf(words, "700."),
    honest: startOf(words, "Szczerze..."),
    thanks: startOf(words, "Dziękuję"),
    ask: startOf(words, "I", 1),
    write: startOf(words, "Napisz"),
    end: voiceDuration(take),
  };
};

export type CaptionPage = { words: Word[]; start: number; end: number };

// Dzieli tekst na krótkie plansze (2-3 słowa), łamane na znakach interpunkcyjnych.
export const captionPages = (take: Take): CaptionPage[] => {
  const words = TAKES[take];
  const pages: CaptionPage[] = [];
  let current: Word[] = [];

  const flush = () => {
    if (current.length === 0) return;
    pages.push({
      words: current,
      start: current[0].start,
      end: current[current.length - 1].end,
    });
    current = [];
  };

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    current.push(word);
    const chars = current.reduce((sum, x) => sum + x.text.length, 0);
    const endsPhrase = /[.,?!]$/.test(word.text);
    const next = words[i + 1];
    // Nie zostawiaj jednoliterowego spójnika ("I", "w", "A") na końcu planszy.
    const shortTail = word.text.length <= 2 && !endsPhrase;
    const tooLong =
      next !== undefined && chars + next.text.length > 17 && !shortTail;
    if (endsPhrase || current.length >= 4 || tooLong) {
      flush();
    }
  }
  flush();

  // Plansza zostaje na ekranie do następnej, ale nie dłużej niż 0.9 s po ostatnim słowie.
  return pages.map((page, i) => {
    const nextStart = pages[i + 1]?.start ?? page.end + 0.9;
    return { ...page, end: Math.min(nextStart, page.end + 0.9) };
  });
};
