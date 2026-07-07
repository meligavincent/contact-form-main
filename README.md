# Frontend Mentor - Contact Form Solution

![Contact form solution preview](./screenshot.png)

This repository contains a polished solution to the
[Frontend Mentor Contact form challenge](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj).
The implementation focuses on accessible form validation, responsive layout
fidelity, and a dependency-free static deployment.

## Links

- Repository: [github.com/meligavincent/contact-form-main](https://github.com/meligavincent/contact-form-main)
- Live site: [meligavincent.github.io/contact-form-main](https://meligavincent.github.io/contact-form-main/)
- Challenge: [Frontend Mentor Contact form](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj)

## Overview

Users can complete a contact form, receive inline validation feedback, navigate
the full experience with a keyboard, and see a success message after a valid
submission. The page is built as a static HTML, CSS, and JavaScript project so
it can be hosted directly on GitHub Pages without a build pipeline.

### User Stories Covered

- Submit the form and receive a visible success toast.
- See validation messages for missing required fields.
- See a specific validation message for incorrectly formatted email addresses.
- Complete the form using only the keyboard.
- Have form fields, errors, and success feedback exposed to assistive
  technologies.
- View an optimized layout across mobile and desktop widths.
- See hover, focus, checked, invalid, and success states for interactive
  controls.

## Built With

- Semantic HTML5 form markup
- CSS custom properties
- CSS Grid and Flexbox
- Local `@font-face` loading for Karla
- Native form semantics enhanced with JavaScript validation
- Accessible focus management and live status messaging
- GitHub Pages static hosting from `main:/`

## Implementation Notes

### Accessible Validation

The form uses native input types and `required` attributes as the semantic base,
then JavaScript controls when validation messages appear. Invalid fields receive
`aria-invalid="true"` only while invalid, and the first invalid field receives
focus after an unsuccessful submit.

```js
function setFieldState(input, errorElement, message) {
  const isInvalid = message !== "";

  if (isInvalid) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }

  errorElement.hidden = !isInvalid;
  errorElement.textContent = message;
}
```

### Keyboard-Friendly Custom Controls

The query type options are styled labels around real radio inputs. This keeps
the controls operable by mouse, touch, keyboard, and screen reader users while
still matching the challenge visuals.

### Self-Contained Assets

The solution uses the supplied local Karla font files instead of loading Google
Fonts at runtime. This keeps the GitHub Pages deployment fast, predictable, and
independent of third-party font requests.

## Local Development

No package installation is required.

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Quality Checks

The finished page was smoke-tested with a local HTTP server and Playwright from
a temporary directory outside the repository.

- `index.html`, `style.css`, and `script.js` returned HTTP 200.
- Desktop page identity matched `Frontend Mentor | Contact form`.
- Browser console had no relevant warnings or errors.
- Empty submit displayed the required-field message and focused `#first-name`.
- Valid submit reset the form, displayed `Message Sent!`, and focused the toast.
- Mobile viewport at 390px rendered the card within the viewport width.

## Project Structure

```text
.
|-- assets/
|   |-- fonts/
|   `-- images/
|-- design/
|-- index.html
|-- script.js
|-- screenshot.png
|-- style.css
|-- style-guide.md
`-- README.md
```

## Continued Development

If this were expanded beyond the challenge scope, the next improvements would be
server-side submission handling, persisted success/error states from an API, and
automated accessibility regression checks in a lightweight test suite.

## Author

- GitHub: [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor: [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
