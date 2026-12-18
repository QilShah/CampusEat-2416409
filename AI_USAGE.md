# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 4
- Tool(s): Gemini
- What I asked for: Help fixing a blank screen and Vite errors in `CartProvider.js`, and improving `useLocalStorage`, `VendorPage`, and `HomePage`.
- What I kept, changed or rejected, and why: I kept the fixes for the `.js`/`.jsx` file errors and the updated page components.
- One thing the AI got wrong and how I fixed it: *(Write one mistake the AI made in Week 4 code and how you fixed it.)*

## Week 5
- Tool(s): Gemini
- What I asked for: Help fixing `node`/`npm` errors in VS Code, setting up `.env.local` Firebase keys, fixing imports/exports in `RegisterPage.jsx`, `Header.jsx`, and `App.jsx`, cleaning up `useVendor`, and connecting `HomePage.jsx` and `VendorPage.jsx` to live Firestore data.
- What I kept, changed or rejected, and why: I kept the PowerShell fix (`Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`) and the Firestore listener code. I changed the folder paths to match my laptop (`C:\reactdev\campuseats`).
- One thing the AI got wrong and how I fixed it: *(Write one mistake the AI made in Week 5 code and how you fixed it.)*

## Week 6
- Tool(s): claude
- What I asked for: Help finishing TODO 3 (`subscribeToMyOrders`), updating `CartProvider.jsx` to remove `orders` and add `clearCart`, updating `CartPage.jsx` (TODO 4), `CheckoutForm.jsx` (`defaultName`), and `OrdersPage.jsx` (`useMyOrders`), and finishing TODO 5 (`cancelOrder`).
- What I kept, changed or rejected, and why: I kept the code for TODO 3, 4, and 5, and the updated `OrdersPage.jsx`. 
- One thing the AI got wrong and how I fixed it: At first, the AI put `useAuth`, `useState`, and `subscribeToMyOrders` inside `CartProvider.jsx`. I told it the exact task instructions, and it gave me the simpler version that just removes `orders` and `placeOrder` and adds `clearCart()`.

## Week 7
- Tool(s): Gemini
- What I asked for: Debugging a blank white screen (`ensureUserProfile` export error in `src/services/users.js`), updating `Header.jsx` with role-based links, adding `ownerUid` and fixing `role` in Firestore
- What I kept, changed or rejected, and why: I kept the code for `RoleRoute.jsx`, `Header.jsx`, `subscribeToVendors`, the next status calculation, `MenuItemCard.jsx`, and `firestore.rules`. I also asked to see exact diffs for `Header.jsx` and `firestore.rules` so I could apply only the needed changes.
- One thing the AI got wrong and how I fixed it: When I first hit the `ensureUserProfile` blank screen, the AI assumed the export was missing or misspelled in `src/services/users.js`. I pasted my file to show both exports were already there, and we narrowed it down to saving the file, checking for duplicates, or restarting Vite.