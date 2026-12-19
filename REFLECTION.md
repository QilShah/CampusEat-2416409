# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
- Imperative code spells out the steps to change the DOM (create, append, update). Declarative code (React) describes what the UI should look like for the current state, and React handles the DOM updates

2. Why must a component name start with a capital letter?
- JSX treats lowercase tags as built-in HTML elements (<div>) and capitalized ones as your own components (<Components>)

3. What does a fragment <>...</> do, and why not just use a <div>?
- <>...</> groups multiple elements under one root without adding an extra DOM node, unlike a <div>, which can clutter markup or break layouts (e.g., inside tables or lists).

4. Name one benefit of splitting the UI into small components.
- Reusability. Write a piece of UI once and use it anywhere

# Week 6 reflection

1. Explain what happens from clicking Place order until it appears on OrdersPage. Name functions and why you don't call `setOrders`.
- `CartPage.jsx` runs `placeOrders`, calls `clearCart()`, and navigates to `OrdersPage.jsx`. There, `useMyOrders` runs `subscribeToMyOrders` (`onSnapshot`) to update the UI automatically, so `setOrders` is never needed.

2. Why is `orders` top-level, and why copy `vendorName`, item names, and prices?
- Top-level makes it easy to query for all roles. Copying details saves a permanent receipt and avoids extra database reads.

3. Your personal feature: Firestore path, fields, and the line that reads it.
- Path: `vendors/{vendorId}` (`name`, `location`, `openHours`, `isOpen`).
- Line: `const q = query(collection(db, 'vendors'), where('approved', '==', true))`

# Week 7 reflection

1. Copy one rule from `firestore.rules` and explain who is allowed and who is blocked.
```javascript
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```
# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
- validation.test.js: checks valid and invalid checkout inputs (like pickup time outside 07:00-22:00) to catch bad orders.
- MenuItemCard.test.jsx: checks the name, price, "Add to cart" click, and disabled sold-out button to catch display or cart bugs.
- ProtectedRoute.test.jsx: checks that guests get sent to /login while signed-in users see /orders to catch route protection bugs.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
- Ran firebase login, firebase init hosting, updated firebase.json and package.json, then ran npm run deploy.
- Live URL: https://<your-project>.web.app
- Problem & fix: Build failed because of an unused SeedPage.jsx import in App.jsx missing seedDemoData. Removed it and the deploy worked.

3. One decision from Weeks 5-8 you would make differently now, and why.
- I would delete temporary dev files like SeedPage.jsx right after using them and run npm run build earlier so unused code doesn't break deployment.