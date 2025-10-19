# QuizDuel Account Deletion

Public page to request account deletion and data removal for the QuizDuel app.

## Overview

This repository contains a static web page that allows QuizDuel users to submit requests for permanent account deletion and data removal, in compliance with GDPR and other data protection regulations.

## Features

- **User-friendly interface** for account deletion requests
- **Form validation** to ensure accurate information submission
- **Privacy information** explaining what happens during account deletion
- **GDPR compliance** with clear data retention policies
- **Responsive design** that works on all devices
- **Accessibility** features including ARIA labels and keyboard navigation

## Usage

Simply open `index.html` in a web browser to access the account deletion request form.

### For Users

1. Open the account deletion page
2. Enter your email address and username
3. Optionally provide a reason for leaving
4. Confirm that you understand the action is permanent
5. Submit the deletion request

### What Gets Deleted

When you request account deletion:
- Your personal information will be permanently deleted
- Your game history and statistics will be removed
- Your username will become available for others to use
- This action cannot be undone

## Files

- `index.html` - Main page with the deletion request form
- `styles.css` - Styling and responsive design
- `script.js` - Client-side form validation and handling

## Development

To view the page locally:

```bash
# Simply open index.html in your browser
open index.html
```

Or use a simple HTTP server:

```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server installed)
npx http-server
```

Then navigate to `http://localhost:8000`

## Privacy & Data Protection

We process account deletion requests in accordance with GDPR and other data protection regulations. Requests are processed within 30 days. Some information may be retained for legal or regulatory purposes.

## License

This project is intended for use with the QuizDuel application.