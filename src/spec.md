# Specification

## Summary
**Goal:** Enhance the birthday site with user-initiated background music, an interactive envelope reveal, a photo memories section, and additional heartfelt messaging tied to the cake slice reveal.

**Planned changes:**
- Add a dedicated background music player that starts only after a user gesture, loops smoothly, and provides play/pause plus volume (or mute/unmute) controls with a non-disruptive fallback if audio fails.
- Add a prominently placed heartfelt English paragraph about friendship, shared memories, gratitude, and appreciation for Vaishnavi, styled with an elegant handwritten-style font and mobile-friendly readability.
- Implement an interactive envelope component that appears sealed by default, opens with a smooth animation on click/tap to reveal a personal message, and can be toggled open/closed with accessible labels.
- Add a mobile-responsive “photo memories” section (collage/slider/polaroid-style) that loads images from static assets and uses placeholders when images are missing.
- Update the cake slice interaction to reveal the exact hidden message after cutting: “Happy Birthday, Vaishnavi 🎂💖 This is just a small piece of how special you are to me.”, without disrupting existing celebration effects or post-cut messaging.

**User-visible outcome:** Visitors can start and control soft looping background music, open a sealed envelope to reveal a hidden note, browse a warm photo memories layout, read a heartfelt handwritten-style paragraph, and see a new hidden message revealed when the cake slice is cut.
