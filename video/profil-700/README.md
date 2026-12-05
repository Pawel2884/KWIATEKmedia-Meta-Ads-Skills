# Profil 700 — animacja 3D profilu KwiatekMedia (9:16, 1080x1920, 30 fps)

Pływające okno 3D ze zrzutem profilu, licznik 200 -> 701, karta z prośbą o komentarz,
napisy zsynchronizowane ze słowami lektora (ElevenLabs, głos "Paweł głos do reklam KM").

## Render

Bez lektora (obraz + napisy + efekty dźwiękowe):

    npx remotion render Profil700 out/kwiatekmedia-700-bez-lektora.mp4 --props='{"take":"b","withVoice":false}' --crf=17

Z lektorem — wrzuć plik MP3 z ElevenLabs jako `public/voice-b.mp3` (ujęcie 2)
albo `public/voice-a.mp3` (ujęcie 1) i ustaw to samo ujęcie w `take`:

    npx remotion render Profil700 out/kwiatekmedia-700.mp4 --props='{"take":"b","withVoice":true}' --crf=17

Czasy słów obu ujęć są w `src/voice.ts` — od nich zależą napisy i momenty animacji.
