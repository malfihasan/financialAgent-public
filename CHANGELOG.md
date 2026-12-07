# Changelog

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
