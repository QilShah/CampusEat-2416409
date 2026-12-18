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