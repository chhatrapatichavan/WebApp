# BeautyProduct.com

A responsive beauty and personal care storefront built with HTML5, CSS3 and vanilla JavaScript. The original brand names and image assets are retained. Product names and ₹550 prices follow the starter catalog where available; supplemental descriptions, ratings, newsletter entries, contact messages, and orders are illustrative demo content.

## Run locally

For a local server without extra dependencies, run `node dev-server.cjs` from this folder, then visit `http://localhost:8000/beauty.html`. You can also use the VS Code Live Server extension or `python -m http.server 8000`. Opening `beauty.html` directly also works for browsing; Web Crypto demo password hashing may require a local server.

## Features

- Responsive home, product catalog, contact, account, cart, wishlist, checkout and confirmation pages.
- Product search, category/brand filters, max-price filter, sorting and a product details dialog.
- Cart and wishlist persistence, quantity controls, toast messages and newsletter/contact demo forms.
- Demo registration and login store a SHA-256 password digest and account data in LocalStorage. This is not production authentication and must not be used with real passwords or sensitive data.
- Checkout stores a sample order locally and clears the cart. No payment processing or real message delivery is provided.

## Upload to the existing GitHub repository

Keep this project in its own `BeautyProduct` folder in the repository. Copy the project files into that folder, review the changes with `git status`, then commit and push the folder using your normal Git workflow. Do not replace unrelated projects or the repository's root README.
