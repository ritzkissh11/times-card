# Times Card

Interactive prototype for managing a credit card: pay a bill, control where the card can be used, block it, and redeem rewards. Built from the Figma screens and design system, in plain HTML, CSS and JavaScript.

| Home | My Card | Pay | Spend controls | Rewards |
|---|---|---|---|---|
| ![Home](docs/screens/01-home.png) | ![My Card](docs/screens/03-my-card.png) | ![Choosing how to pay](docs/screens/06-pay-via.png) | ![Spend controls](docs/screens/11-spend-controls.png) | ![Rewards](docs/screens/15-rewards.png) |

## Run it

Download or clone the repository and open `index.html` in a browser. There is nothing to install or build.

To start in a particular state, use the list beside the phone or add a hash: `index.html#standard`, `#points`, `#today` or `#overdue`.

## What works

- **Pay a bill.** Choose the total, the minimum or your own amount, then pay by netbanking or UPI. The receipt shows the amount and method. Paying in full clears the bill.
- **Spend controls.** Turn each type of spend on or off. E-commerce asks for a limit per transaction first.
- **Block and re-issue.** Confirm, verify, and My Card shows the card as blocked.
- **Transactions, settings and rewards.** Switch between Unbilled and Billed, expand notification settings, and tap a voucher to spend the coin.

Parts with no design yet, such as Memberships and Lock Card, say so when tapped.

## Files

| Path | Contents |
|---|---|
| `index.html` | Page shell |
| `js/screens.js` | Screen templates |
| `js/app.js` | State, navigation and interactions |
| `js/icons.js` | Icons exported from Figma |
| `css/tokens.css` | Colours, spacing, radii and text styles as CSS variables |
| `css/app.css` | Component and layout styles |
| `tokens/tokens.json` | The same tokens as design token JSON |
| `docs/screens/` | Screenshots |

## Design source

- [Prototype in Figma](https://www.figma.com/proto/2vLs6HWWjHDwrfRhd6OM0J/Card-Management?node-id=3782-10948&starting-point-node-id=3782-10948&page-id=3782-10947&scaling=scale-down)
- [Screens](https://www.figma.com/design/2vLs6HWWjHDwrfRhd6OM0J/Card-Management?node-id=3769-6043)
- [Design system](https://www.figma.com/design/2vLs6HWWjHDwrfRhd6OM0J/Card-Management?node-id=3760-5505)

## Notes

- All data is sample data. No payment is made and nothing is sent anywhere.
- The person, phone number and email are placeholders.
- The bank's own payment page is replaced by a short explanation, because it belongs to the bank.
- The product typeface is Metropolis. This build uses Montserrat, included under the SIL Open Font License (`assets/fonts/OFL.txt`).
- Brand names and logos belong to their owners and appear only to illustrate the design.
