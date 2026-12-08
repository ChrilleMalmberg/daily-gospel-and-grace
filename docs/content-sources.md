# Content sources and rights notes

This document records the texts and content boundaries used by My Faith. It is not a blanket license for the repository or legal advice.

## King James Bible

The app contains the 66-book KJV Protestant canon in `public/bible/`. Book metadata is maintained separately from the text. Scripture references and quoted Gospel passages use this translation.

The KJV is public domain in many jurisdictions, including the United States, but rights in the United Kingdom are subject to Crown privileges. Check the requirements where you distribute it; do not assume one worldwide permission applies.

## The Book of Enoch

- **Work:** 1 Enoch, in R. H. Charles’s 1917 English translation.
- **Source:** [Project Gutenberg ebook 77935](https://www.gutenberg.org/ebooks/77935).
- **App edition:** 108 chapters, retaining the main Ethiopic text; alternative Greek readings and footnotes were omitted during conversion. Poetic line breaks are preserved.
- **Storage:** `public/enoch.json`.

This is a separate non-canonical reading, not a book added to the KJV. Project Gutenberg’s terms and public-domain determinations are jurisdiction-specific; consult the linked source before redistributing its edition or branding.

## The Gospel of Thomas

- **Translation:** Mark M. Mattison’s public-domain English translation.
- **App edition:** prologue, 114 sayings and translation notes.
- **Storage:** `public/thomas.json`, which also records the source URL, translator and license declaration.

Preserve those fields and translation notes when changing or redistributing the text. Thomas is shown under the separate Enoch section, not included in the KJV canon, daily verses or WWJD sources.

## Prayers, quotes and WWJD

Prayers and Luther quotations carry source labels in their data files. Some prayers are adaptations or were written for this app; those must not be represented as historical quotations. Historical works and modern English renderings may have different rights, so review exact wording and attribution before broader redistribution.

WWJD answers are devotional interpretations based on cited Gospel passages. They are not a historical transcript of Jesus answering modern questions, nor a substitute for professional medical or mental-health care. Keep the distinction between Scripture quotations and application clear.

## Application code and dependencies

The owner chose the GNU General Public License, version 3 or later, for the application code (see `LICENSE`). It does not relicense the texts above, which keep their own terms. Do not change the license without the owner’s decision. Dependencies retain their respective licenses; consult their packages when distributing the application. Inspiration from AndBible and Xiphos does not imply affiliation or inheritance of either project’s license.
