# Bukti Submit — Recipe v1

- Bounty: `u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f`
- Link: https://make.fun/competitions/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
- Entry (157 chars, exact):

  > Boil full-fat coconut milk 8 minutes until it splits into clear oil, sear raw shrimp 90 seconds in those toasted curds, and glaze in the pan with fish sauce.

## Gate evidence

- Duel buta: **2-0** (entry menang dua-duanya).
- Duplicate check: **0** (tidak ada teks identik ditemukan).
- Previous entry: **tidak ada** (belum ada entry sebelumnya di bounty ini).

## Test results (clean-room rebuild, sesi ini)

Staged process:

1. `main.ts` v1 ditulis (Node only, `node:fs`; self-check panjang 1–160).
2. Tes v1: disalin ke `/tmp`, `/output` diganti folder temp, dijalankan
   dengan `node` → output 157 bytes, exact match dengan teks entry,
   sha256 `c19a675724d8bec989f4d2dc8d32e33aad6eb3f673f946752ba9ee82bffacec8`.
3. `main.ts` di-edit: self-check diperkuat (non-blank, gate 1–160 +
   panjang eksak 157, single-line tanpa newline/CR, tanpa padding
   whitespace, opening/closing terkunci), komentar diperjelas.
   Teks entry tidak berubah.
4. Tes ulang 2x (folder temp terpisah):
   - Run 1: `OK: wrote 157 chars (single line, gates passed)`,
     157 bytes, sha256 `c19a675724d8bec989f4d2dc8d32e33aad6eb3f673f946752ba9ee82bffacec8`.
   - Run 2: `OK: wrote 157 chars (single line, gates passed)`,
     157 bytes, sha256 `c19a675724d8bec989f4d2dc8d32e33aad6eb3f673f946752ba9ee82bffacec8`.
   - `cmp` run 1 vs run 2: **byte-identical**.
   - Verifikasi Python: panjang 157, exact match `True`, tidak ada newline.

Output contract: menulis teks entry persis (tanpa trailing newline)
ke `/output/entry.txt`.
