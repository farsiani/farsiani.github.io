# Sudoku for Maman

A calm, beautiful Sudoku made for Maman, with love.

- Four new puzzles every day (Easy, Medium, Hard, Expert), worked out from the date
- A bank of 60 hand-checked puzzles, plus fresh puzzles on demand
- Missed days stay playable
- English and Farsi (right-to-left, Persian numerals, Imperial calendar)
- Sudoku: every finished puzzle weaves a row of a Persian carpet and adds a ghazal of Hafez (collect all 495). Letters: it adds a quatrain of Khayyam (collect all 106)
- Works offline and can be added to a phone's home screen

Everything runs in the browser; progress is saved on the device. No server, no tracking.

Credits
- Poems of Hafez: Qazvini–Ghani edition, from Ganjoor via the Open Philology Project (PerseusDL canonical-farsiLit).

Made by Farshad.

- Quatrains of Khayyam (Letters): collection compiled by Mohsen Majid Tajrishi, digitised by Mehdi Sadeghi, CC BY 4.0 (github.com/mehdisadeghi/khayyam).


## Colors tab
`/colors/` is a 12×12 Color Sudoku: twelve soft watercolour pastels, each with its own pattern (dots, stripes, chevrons, slants, checks, waves, diamonds, crosses, blossoms, scallops, zigzag, stars) so it also works for colour-blind players. Its own progress is saved separately and it collects the ghazals of Hafez.

## Ten tab

`/ten/` is "Make Ten", a calm merge game (the fifth tab): tap a group of matching numbers, tap again where the bigger number should appear, climb to ten and beyond. The numbers use the Colors palette, progress is stored on the device (`ten.v1.*`), and the fox comments in English and Farsi. Built by `build_ten.py` from the Colors page shell.

## 2048 tab

`/2048/` is a calm 2048 (the sixth tab): swipe or use the arrow keys to slide the tiles, matching numbers merge, reach 2048 and keep going. Same palette and fox as the other games, copper accent, progress stored on the device (`g2048.v1.*`). Built by `build_2048.py`.

## Pasur tab
`pasur/` is Pasur (پاسور), the Persian card game, played against the fox using the Iranian rules. A number card takes table cards that add up to 11 with it. A Jack takes all number cards and Jacks. A King takes a King and a Queen takes a Queen. A Sur scores 5; it doesn't count with a Jack, in the last deal, or at 50+ points, and a Sur cancels the opponent's Sur. Haft Khaj (7+ clubs) scores 7, 10♦ 3, 2♣ 2, and each Ace and Jack 1. First to 62 wins. There are two levels, Gentle fox and Clever fox. Built by `build_pasur.py`.

## Dum & Tak tab
`/drum/` is Dum & Tak (تُم و تَک), a call-and-response rhythm game on a daf (the twelfth tab). The fox plays a short drum phrase; Maman plays it back, tapping the middle of the daf for Dum and the edge for Tak. Ten lessons named after Iranian cities (Shiraz to Qazvin) add Tak, quick pairs, longer and six-eight phrases, and finally play by ear. Timing is judged on the gaps between her own taps, so phone sound delay does not matter. All sounds are synthesized in the browser (no audio files). Progress is stored on the device (`drum.v1.*`). Cocoa and brass theme.

## The fox (Fox-01)
`fox.js` is shared by every page and picks the drawings in `img/fox/`: big faces in three kinds of neckwear that change daily (`f/<face>-n|s|b.webp`), full figures and costumes (`<name>.webp`) and looping animations (`a/<name>.webp`). The front page shows a new costume every day, with special ones for Nowruz and Christmas; each game has its own costume.

## Slide tab
`/slide/` is the sliding-tile puzzle: 144 number levels in 12 chapters, three daily puzzles, and Travel posters, 12 original retro posters (`slide/art/<place>-en|fa.webp`, thumbnails in `slide/art/t/`) to put back together at 3x3, 4x3 or 4x4. Poster art made for the site with Gemini; lettering in Josefin Sans and Lalezar. Progress is stored on the device (`slide` keys).

## Quill tab
`/quill/` is a daily word puzzle: one hidden five-letter English word a day (word No. 1 is 22 December 2026), six tries, with the meaning in English and Farsi at the end. Past 30 days and endless practice words too. Everything is stored on the device.

## Stamp tab
`/stamp/` (Stampwork) is a layered-print puzzle: choose an ink, a woodblock and a quarter turn, then press, until the print matches the target. 144 prints in 12 chapters, three fresh prints a day, stars and medals. Every print is checked: it can be solved within par and never in fewer presses.

## Shear tab
`/shear/` is a fair-share puzzle: cut a glazed tile with straight lines so every piece holds the same motifs. 144 tiles in 12 chapters (one to three cuts, twelve tile shapes, medallions, nails and stones), three fresh tiles a day, stars and medals. Every tile is checked by the solver.

## Scribe's Cipher and Falling Type tabs
`/cipher/`: every number hides a letter; 144 pages with 12 suspects, three a day, free pages. `/falling/`: letters drop into their own columns and print a famous line; 144 lines, three a day, free play. Both in Persian and English, both use `bz/`.

## Jadval tab
`/jadval/` is a crossword in two editions, Persian and English: 144 grids each in 12 chapters, three a day and six free sizes. The saffron squares of each grid spell a word that finishes a saying or a line of poetry.

## Beyt tab
`/beyt/` is Persian only: the torn pieces of a classical couplet, 144 levels in 12 chapters that get harder step by step, three a day and three free modes.

Both pages share `bz/` (style, tab row, fonts; see `bz/fonts/OFL.txt`).
