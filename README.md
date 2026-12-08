# KhanaHub

**Taste Nepal, Order Happiness.**

KhanaHub is a mobile-first restaurant ordering Progressive Web App (PWA) built with **Angular 15**, **PrimeNG 15**, **TypeScript**, **RxJS**, and **SCSS**. Browse Nepali dishes, search and filter the menu, manage your cart, and try a complete delivery or pickup order.

> **Demo note:** This project uses mock data and browser `localStorage`. It does not send orders to a real restaurant or collect real payments.

## 📸 Application Screenshots

Here is a preview of the main KhanaHub ordering journey.

### 1. Home Page
Discover Nepali food, explore popular categories, and browse featured dishes.

![KhanaHub Home Page](screenshot/Home%20Page.png)

### 2. Your Cart
Review selected dishes, update quantities, remove items, and view the order summary.

![KhanaHub Your Cart](screenshot/Your%20Cart.png)

### 3. Checkout
Enter customer details, provide delivery information, and choose Delivery or Pickup.

![KhanaHub Checkout](screenshot/Checkout.png)

### 4. Order Placed
View the order confirmation and generated order reference after placing a demo order.

![KhanaHub Order Placed](screenshot/Order%20Placed.png)

## ✨ Features

- Mobile-first, responsive restaurant ordering experience
- Home page with popular food categories and featured dishes
- Menu browsing by category
- Food search and vegetarian filtering
- Food detail pages
- Shopping cart with add, update quantity, and remove actions
- Cart and order persistence using browser `localStorage`
- Guest checkout
- Delivery and Pickup fulfillment options
- Order summary and confirmation page
- PWA manifest and Angular service worker
- Mock JSON data; no backend required

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 15 |
| UI Library | PrimeNG 15 + PrimeIcons |
| Language | TypeScript |
| Styling | SCSS |
| Reactive State | RxJS |
| Routing | Angular Router |
| Forms | Angular Reactive Forms |
| Persistence | Browser LocalStorage |
| PWA | Angular Service Worker |
| Testing | Jasmine / Karma |

## 🚀 Run Locally

### Prerequisites

- Node.js 18.x
- npm compatible with the project lockfile

### Installation

```bash
# Clone the repository
 git clone <your-public-repository-url>

# Move into the project directory
cd KhanaHub

# Install the exact locked dependencies
npm ci

# Start the Angular development server
npx ng serve --project khanahub
```

Open **http://localhost:4200** in your browser. If port 4200 is already in use, run:

```bash
npx ng serve --project khanahub --port 4318
```

On Windows PowerShell, if script execution prevents `npm` or `npx` from running, use `npm.cmd` and `npx.cmd` instead.

## 🛒 Try the Ordering Flow

1. Open the Home page.
2. Navigate to the Menu.
3. Browse food categories and search for a dish.
4. Open a food item to view its details.
5. Add the dish to your cart.
6. Increase or decrease quantities, or remove items.
7. Review the cart and order summary.
8. Proceed to checkout.
9. Enter sample customer details and delivery information.
10. Select Delivery or Pickup.
11. Review the final amount and place the demo order.
12. View the order confirmation.

The demo order is stored in the current browser only. It is not transmitted to a restaurant, and no payment is processed.

## 🧪 Build and Test

```bash
# Check installed dependencies
npm ls

# Development build
npx ng build

# Production build
npx ng build --configuration production

# Run unit tests
npx ng test --watch=false
```

The production build is generated in `dist/khanahub/`.

## 📱 PWA Notes

KhanaHub includes a web app manifest and Angular service worker configuration. To verify production service-worker behavior, build the production version and serve the production output over a local HTTP server. Service-worker registration and installability should be checked in the browser. Production PWA installation on a deployed site requires HTTPS.

Offline behavior is limited to the app shell and cached assets. A locally saved demo order is not sent to a restaurant when connectivity returns.

## 🗂️ Project Structure

```text
KhanaHub/
├── docs/                    # Project, architecture, deployment, and QA docs
├── screenshot/              # README application screenshots
│   ├── home-page.png
│   ├── your-cart.png
│   ├── checkout.png
│   └── order-placed.png
├── src/
│   ├── app/
│   │   ├── core/             # Models, services, data, and storage
│   │   ├── shared/           # Reusable UI components
│   │   └── features/         # Home, menu, cart, checkout, confirmation
│   ├── assets/               # Images, icons, and static assets
│   └── environments/
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```

## ⚠️ Limitations

- No backend or live restaurant integration.
- No real payment gateway; payment is simulated for demonstration.
- Cart and demo orders are stored in the current browser's local storage.
- Clearing browser storage removes locally saved cart and order data.

## 📄 License

MIT
