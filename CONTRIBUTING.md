# 🤝 Contributing to AETHER

AETHER is a zero-dependency world clock in vanilla HTML/CSS/JS. 🪐

## Development

- No build step: open `index.html` in a modern browser.
- Keep it dependency-free — no frameworks, no CDNs.
- Time math goes through `Intl.DateTimeFormat` so DST and offsets stay
  correct; please don't hand-roll timezone tables.
- New cities should include name, country and IANA timezone.
