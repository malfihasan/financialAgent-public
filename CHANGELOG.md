# Changelog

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
