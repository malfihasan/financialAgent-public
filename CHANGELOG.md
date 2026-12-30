# Changelog

## Unreleased

These changes are in the online demo and will ship in the next app release.

### Added

- Budget heatmap: tiles sized by budget and coloured by the change in spending from the previous period.
- Traditional budget view: a second net row after wishlist set-asides.
- The online demo includes a read-only Budget page with a made-up budget.

### Changed

- The Heatmap option of Where Money Goes is removed.
- Category icons under budget entries are removed.

## v1.3.7

### Added

- Partial merge for Recovery Data: add the bank and investment statements in an exported ZIP to a profile that already has data.
- Capital One credit-card PDF statements, including co-branded cards such as the Kohl's Rewards Visa.
- Robinhood** activity imports under **Investments & crypto: Holdings are rebuilt from buys, sells, transfers and dividend share counts, valued at the latest trade price, plus net cash.
- Robinhood monthly statement PDFs: The printed Portfolio Value becomes the account balance, checked to the cent, and newer activity CSVs are applied on top of it.
- Coinbase PDF statements import alongside CSVs.
- Live stock prices: Fills in missing or outdated prices of Robinhood stocks from Yahoo Finance for the end of the processing range.
- Crypto holdings show Realized value.
- Walmart.com order invoices are read directly from the PDF, with full product names, quantities, savings, shipping, and tax.
- Plus 5 smaller improvements.

### Changed

- Spending rings replace every pie and donut chart.
- Net worth keeps the total, dates shown, and Bank of America checkpoint refresh with its status in one summary card.
- Net worth follows the last processing date range. Balances outside it are no longer counted; the page names the accounts it leaves out.
- Coins whose purchases are missing from the imported statements no longer show a made-up average cost or gain.
- Import now has one set of steps for everything.
- Investment account cards have View source files in their three-dot menu, like bank accounts, to view, open, or remove each imported file.
- The "receipts imported" note moved from the Process page header to the Import page's Run processing strip.
- Transactions filters for categories, types, budget scope, how categorized, accounts, and family members are now multi-select, with Select all, per-value Only, search for long lists.

### Fixed

- Renaming an account on Import now shows the new name on Transactions right away; previously the original filename label kept appearing even after processing.
- Chase PDF statements import again: summary totals come only from ACCOUNT SUMMARY, amounts like are read, and Amazon order-number lines no longer end up in descriptions.

## v1.3.6

### Added

- Optional Emergency fund on Budget: designate checking, savings, or taxable brokerage accounts from Import's account menu, set a minimum per account, and track health with compact account cards.
- Safety Net & Goals** section on Budget combining the emergency fund with **Wishlist goals: Priority, linked account, "Already saved", per-month entries, funded status, status cards, Mark purchased / Reopen, and a monthly health chart.
- Essential / Optional tag for budget expense rows, stored in a new CSV column with defaults for older files.
- Recurring Event Calendar: click-to-zoom days, list view, remove an entry for one month or the whole series, add your own recurring entries.
- Fidelity and Merrill investment cards on Import now show Processed with their first-to-latest snapshot dates.
- Documentation pages for Overview and Monthly, plus Target receipts, last-four mismatch retry, account rename/delete, automatic post-run reload, and terminal receipt commands.
- Fidelity Positions CSV imports for brokerage, IRA, 401, and HSA balances: group holdings by full account identity, sum Current value including cash.
- Optional Off-budget investments section at the bottom of Import, with styled CSV selection, filename Change/Remove controls, and collapsed Optional import settings for dates and explicit same-date replacement.
- Plus 20 smaller improvements.

### Changed

- Import order is now the import wizard, Off-budget investments, then Accounts grouped into On budget and Off budget; imported investment accounts appear in the Off budget group.
- Budget's Wishlist / Piggy Bank Details card is replaced by Safety Net & Goals.
- Individual and aggregate net-worth charts now use smooth curves between dated checkpoints; intermediate values are illustrative, not measured valuations.
- Net worth's bank/Fidelity import action is at the bottom of the page; the Bank of America checkpoint-refresh control remains near the top.
- Budget expense labels now describe fixed costs as Fixed / Recurring.
- Manual-category overwrite clears transaction splits before recalculation; normal processing runs preserve them.
- About now reports an available update only when the public release semantic version is newer than the installed version.
- Overview page "How the months compare" chart legend now displays in a single row for cleaner layout.
- Plus 3 smaller improvements.

### Fixed

- Chase credit-card PDFs: the singular PURCHASE heading is recognized and the year-to-date totals / interest-rate table no longer leak into transaction descriptions.
- American Express PDFs: the statement opening date is calculated from Days in Billing Period instead of being inferred from the earliest transaction.
- Target receipts: invoices that label tax as Sales tax or prefix items with a 10-digit number and dash now parse instead of failing reconciliation.
- Amazon receipts: delivery-status lines are no longer added to the first item's name.
- Account Label dropdown no longer causes dashboard to go blank when interacting with it.
- File size display accuracy for uploaded statements.
- Chart control toolbar layout breaking into multiple rows on smaller screens.

## v1.3.5

### Fixed

- Apple Card imports now keep purchases in the correct statement period even when their clearing date differs from the transaction date.
- Wells Fargo account activity imports now accept both the headerless CSV layout and exports that include a header row.

### Changed

- The Family navigation tab now appears after Net worth in the dashboard.

## v1.3.4

Changes since v1.3.3:

- Enable an optional family account, assign transactions or bank accounts to
  family members, and explore income, spending, savings, and trends by member
  on the new Family page. Assignments are preserved across processing runs.
- Import Merrill / Bank of America 401(k) statement PDFs or holdings CSVs for
  retirement and investment accounts. Balances appear on Net worth as
  off-budget accounts without creating income or spending transactions.

## v1.3.3

Changes since the previous public release, v1.3.1:

- Import Apple Card, Capital One credit and 360 checking/savings, and Wells
  Fargo checking/savings and credit card CSVs.
- Import Bank of America checking, savings, and credit card PDF statements,
  plus American Express and Chase credit card PDF statements. Imports are
  validated against the account and statement totals; unsupported layouts are
  rejected. Other bank PDFs and Chase checking/savings PDFs are not supported.
- Import several statement files at once; a rejected file no longer prevents
  other valid files from being imported.
- Create custom categories across profiles, choose from a searchable emoji
  picker, and delete custom categories when they are no longer needed.
- Switch the documentation between light and dark themes; it also follows the
  dashboard theme when opened from the app.
- Expand or collapse the Overview banner and see credit card inflows labeled
  as payments and credits.

For installation and upgrade instructions, see the [installation guide](INSTALL.md).
Download packaged releases from the [Releases page](https://github.com/malfihasan/financialAgent-public/releases).
