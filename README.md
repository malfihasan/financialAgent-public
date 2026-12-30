<div align="center">

<img src="assets/finagent-logo.svg" alt="FinAgent logo" width="160">

# FinAgent

**FinAgent turns downloaded bank statements into a private, local dashboard for your spending, budgets, and financial trends.**

[![Try the interactive demo](https://img.shields.io/badge/Live%20Demo-Try%20the%20UI-FF5400?style=for-the-badge&logo=googlechrome&logoColor=white)](https://malfihasan.github.io/financialAgent-public/demo/)
[![Download for Windows](https://img.shields.io/badge/Download-Windows-0078D4?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0wIDMuNCA5LjggMnY5LjVIMHptMTEgLTEuNkwyNCAwdjExLjRIMTF6TTAgMTIuNmg5Ljh2OS41TDAgMjAuN3ptMTEgMGgxM1YyNGwtMTMtMS44eiIvPjwvc3ZnPg==)](https://github.com/malfihasan/financialAgent-public/releases/latest/download/FinAgent-Windows-x64.exe)
[![Download for macOS](https://img.shields.io/badge/Download-macOS-555555?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/malfihasan/financialAgent-public/releases/latest/download/FinAgent-macOS.dmg)
[![Download for Linux](https://img.shields.io/badge/Download-Linux-F5792A?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/malfihasan/financialAgent-public/releases/latest)

</div>

<div align="center">

[![Latest Release](https://img.shields.io/badge/Latest%20Release-v1.3.7-brightgreen?style=flat-square)](https://github.com/malfihasan/financialAgent-public/releases/latest)
[![License: Personal Use](https://img.shields.io/badge/License-Personal%20Use-1F6FEB?style=for-the-badge&logo=readthedocs&logoColor=white)](LICENSE)
[![Platforms](https://img.shields.io/badge/Platform-macOS%20%7C%20Linux%20%7C%20Windows-6E7781?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yIDNoMjBhMSAxIDAgMCAxIDEgMXYxMmExIDEgMCAwIDEtMSAxaC03djJoM3YySDZ2LTJoM3YtMkgyYTEgMSAwIDAgMS0xLTFWNGExIDEgMCAwIDEgMS0xem0xIDJ2MTBoMThWNXoiLz48L3N2Zz4=)](https://github.com/malfihasan/financialAgent-public/releases/latest)

</div>

> 📝 **Why FinAgent?** The story behind the project — the problem it solves and
> why it might be right for you:
> **[Why I Built FinAgent — and Why You Might Want to Use It](https://pathoftruth3.substack.com/p/why-i-built-finagentand-why-you-might?r=6kx47y&utm_campaign=post&utm_medium=web)**

FinAgent turns downloaded bank statements into categorized transactions, budgets,
and financial trends without requiring bank credentials or a hosted FinAgent account.
Statement files, rules, configuration, and processed results remain in folders you
control on your computer.

## ✨ What It Does

- 🏦 Imports and normalizes statement files from Bank of America, American Express,
  Apple Card, Capital One, Chase, Citi, U.S. Bank, and Wells Fargo.
- 🧠 Categorizes transactions with editable rules, optional merchant/location lookup,
  and optional Ollama, Claude, or OpenRouter assistance.
- 🗂️ Maintains one persistent transaction master while preserving categories edited
  from the dashboard.
- 🧾 Splits mixed purchases across categories without rewriting the transaction master.
- 📅 Supports inclusive date-range views without deleting older transaction history.
- 📊 Provides a local dashboard for totals, trends, category analysis, transaction
  review, budgets, and rule management.
- 🐷 Plans Wishlist / Piggy Bank goals alongside fixed, recurring, and variable costs.
- 🏛️ Tracks checking account balances over time from each statement's own
  "Beginning balance as of" line, with its own scoped refresh run.
- 🗄️ Exports and restores local Recovery Data, and protects full reset with typed confirmation.
- 💻 Runs with a guided setup and statement-import workflow on macOS, Linux, and Windows.

<div align="center">
[![FinAgent dashboard with synthetic sample data](assets/dashboard-preview.png)](https://malfihasan.github.io/financialAgent-public/demo/)

[![Try the interactive demo](assets/interactive-demo-button.svg)](https://malfihasan.github.io/financialAgent-public/demo/)

</div>

**[▶ Watch the 15-second dashboard tour](assets/dashboard-tour.mp4)**

The tour and read-only demo use synthetic sample data. The demo includes
the app's Overview, Monthly, Budget, Transactions, and Net worth screens.
Overview and Monthly include category charts, a table, and expandable spending,
account, and categorization details; Budget shows a made-up plan as a heatmap,
a visual list, or a spreadsheet; Transactions can be searched and filtered; Net
worth shows sample checking, savings, and retirement balances. Editing,
statement import, processing, categorization, rules, and settings are available
in the full app, not the online demo.

## How FinAgent Works

[![FinAgent architecture: from statement import through rules, optional lookup and AI, to the dashboard](assets/how-finagent-works.svg)](assets/how-finagent-works.svg)

Select the diagram to view it at full size. Some bank PDFs are supported; see
the [installation guide](INSTALL.md#adding-bank-statements) for details.

## 📚 Documentation

Full installation, setup, terminal, and configuration guides are available online:
**[https://malfihasan.github.io/financialAgent-public/docs/](https://malfihasan.github.io/financialAgent-public/docs/)**

## 🚀 Installation

FinAgent is available for macOS, Linux, Windows, and Docker. Choose your
platform:

> Every release uses the same filenames (e.g. `FinAgent-macOS.dmg`) — the
> version lives in the release's git tag. To get an older version, open the
> [Releases page](https://github.com/malfihasan/financialAgent-public/releases)
> and download from that specific tag instead of "latest".

### 🍎 macOS

<p align="center">
   <img src="docs/tutorial_dmg_install.gif" alt="macOS installation quick start: download FinAgent from the GitHub releases page" width="800">
</p>

<p align="center"><em>macOS installation quick start: download the latest release and begin setup.</em></p>

1. **Download** the latest `FinAgent-macOS.dmg` from the
   [GitHub releases page](https://github.com/malfihasan/financialAgent-public/releases/latest).

2. **Install** — open the `.dmg` and drag **FinAgent.app** into `Applications`.

3. **First launch — approve the security check.** Development builds are not
   notarized with a paid Apple Developer ID, so macOS Gatekeeper may say Apple
   could not verify that FinAgent is free of malware and offer to move it to
   the Trash:
   - Right-click (or Control-click) **FinAgent.app** → **Open** → **Open**.
   - If macOS still refuses ("Apple could not verify…"), go to
     **System Settings → Privacy & Security**, scroll to the Security
     section, and click **"Open Anyway"** next to the FinAgent message,
     then confirm with your password or Touch ID.
    - For a release downloaded from the official FinAgent Releases page that
       you trust, Terminal can remove the quarantine flag:
     ```bash
     xattr -dr com.apple.quarantine /Applications/FinAgent.app
     ```
   This approval is needed **once per install/update**. Ad-hoc signing does
   not remove the warning for downloaded apps; avoiding it requires Apple
   notarization and a paid Apple Developer account.

4. **Launch** — double-clicking FinAgent.app opens a Terminal window, starts
   the app, and opens your browser on the dashboard. First run walks you
   through the setup wizard.

**Set up the `finagent` terminal alias (macOS)** — the docs and dashboard
refer to the `finagent` command. The binary lives inside the app bundle, so
add an alias to your shell profile:

```bash
# zsh (default on modern macOS)
echo 'alias finagent="/Applications/FinAgent.app/Contents/MacOS/finagent"' >> ~/.zshrc
source ~/.zshrc

# bash
echo 'alias finagent="/Applications/FinAgent.app/Contents/MacOS/finagent"' >> ~/.bash_profile
source ~/.bash_profile
```

Verify it works: `finagent --version`. The wrapper detects how it was
invoked — from a shell it runs inline (all
[terminal flags](https://malfihasan.github.io/financialAgent-public/docs/terminal/)
work as expected); from Finder it opens Terminal.app for you.

> See the full [macOS installation guide](https://malfihasan.github.io/financialAgent-public/docs/installation-macos/)
> for more detail.

### 🐧 Linux (x86_64, ARM64 & Flatpak)

1. **Download** the latest Linux archive for your architecture:
   - **Intel / AMD (`x86_64`)**: [FinAgent-Linux-x86_64.tar.gz](https://github.com/malfihasan/financialAgent-public/releases/latest/download/FinAgent-Linux-x86_64.tar.gz)
   - **ARM64 (`aarch64`)**: [FinAgent-Linux-arm64.tar.gz](https://github.com/malfihasan/financialAgent-public/releases/latest/download/FinAgent-Linux-arm64.tar.gz)

2. **Extract**:
   ```bash
   tar -xzf FinAgent-Linux-x86_64.tar.gz
   cd finagent_bundle
   ```

3. **Install** (recommended — no sudo needed, adds a `finagent` command and an
   app menu entry):
   ```bash
   ./install.sh
   ```
   Or run it in place without installing: `./finagent --setup`.

4. **Flatpak / Flathub alternative (`io.github.malfihasan.FinAgent`)**:
   Install via a single-file `.flatpak` bundle or build using the manifest in [`flatpak/io.github.malfihasan.FinAgent.yml`](flatpak/io.github.malfihasan.FinAgent.yml):
   ```bash
   flatpak install --user FinAgent-Linux-x86_64.flatpak
   flatpak run io.github.malfihasan.FinAgent
   ```

5. **Run the setup wizard** (first time only):
   ```bash
   finagent --setup
   ```

6. **Process your statements**:
   ```bash
   finagent --orgs boa,amex,chase
   ```

### 🪟 Windows

1. **Download** the latest
   [FinAgent-Windows-x64.exe](https://github.com/malfihasan/financialAgent-public/releases/latest/download/FinAgent-Windows-x64.exe).
2. **Run the installer.** It includes the dashboard runtime; no separate Python
   or Node.js installation is required.
3. Leave **Launch FinAgent** selected to open first-run setup, then use the
   Start Menu or optional desktop shortcut for later launches.

See the [Windows installation guide](INSTALL.md#windows) for SmartScreen and
installer troubleshooting.

### 🐳 Docker (Apple Silicon ARM64 & Intel x86_64)

Every release includes native Docker images for both **Apple Silicon (`arm64`)**
and **Intel / AMD (`x86_64`)** containing the packaged executable, dashboard,
documentation, Node.js runtime, and Ollama.

Install Docker Desktop, or Docker Engine with Docker Compose, before continuing.

<p align="center">
   <img src="docs/tutorial_docker_install.gif" alt="Docker installation quick start: download the release files and start FinAgent" width="800">
</p>

<p align="center"><em>Docker installation quick start: download the release files and start FinAgent.</em></p>

1. **Download** the Docker image parts for your architecture from the
   [latest release](https://github.com/malfihasan/financialAgent-public/releases/latest):
   - **Apple Silicon / ARM64**: `FinAgent-Docker-arm64.tar.gz.sha256` and every
     `FinAgent-Docker-arm64.tar.gz.part-*` file.
   - **Intel / AMD**: `FinAgent-Docker-x86_64.tar.gz.sha256` and every
     `FinAgent-Docker-x86_64.tar.gz.part-*` file.
   
   Also download `load_docker_release.sh`, `docker_up.sh`, and `docker-compose.yml`
   from that release. Keep the manifest and all parts together in a fresh folder;
   do not mix versions. Parts are at most 1 GiB; the full runtime is retained.

2. **Load the image** and make the launcher executable:
   ```bash
   # Checks every part, detects the host architecture, and streams into Docker.
   bash load_docker_release.sh
   chmod +x docker_up.sh
   ```

   No combined archive is created. Older single-file releases still support
   `docker load -i <archive>.tar.gz`. See [Docker installation](INSTALL.md#docker-apple-silicon-arm64--intel-x86_64)
   for requirements and explicit architecture selection.

3. **Start FinAgent.** This basic command skips the optional model download;
   you can select a provider later in Settings:
   ```bash
   ./docker_up.sh \
     --statements "$HOME/Documents/FinAgent/statements" \
     --processing "$HOME/Documents/FinAgent/processing" \
     --port 3001 \
     --docs-port 3003 \
     --no-ollama-model
   ```

4. **Open FinAgent:**
   - Dashboard: [http://localhost:3001](http://localhost:3001)
   - Documentation: [http://localhost:3003](http://localhost:3003)

Both ports are validated before Docker starts. `--docs-port` can select a
different host port, while omitting it uses the dashboard port plus 2.

To use the included Ollama service, replace `--no-ollama-model` with
`--ollama-model` to download the small `qwen2.5:0.5b` model into a persistent
Docker volume. Claude and OpenRouter keys can also be stored in a local .env file that is locked to 600 permissions. See [Quick start](docs/quick-start/#docker) for the shortest
copy-paste command. The [detailed Docker installation](docs/installation-docker/)
covers provider commands, custom models, persistence, updates, and
troubleshooting; [INSTALL.md](INSTALL.md#docker) includes release verification
and cleanup checks.

The statements, processing, and config folders are mounted from the host and
locked in Docker Settings. This ensures the dashboard and processing pipeline
always use the same persistent folders.

### ⚙️ First-Run Setup Wizard

On first launch the wizard will ask for:

| Question | What to enter |
|----------|--------------|
| **Your display name** | Shown in the dashboard header |
| **Statements folder** | Where you drop raw bank CSV downloads (e.g. `~/Documents/FinAgent/statements`). FinAgent creates `BOA/`, `AMEX/`, `CHASE/`, `CITI/`, `USBANK/` subfolders here automatically. |
| **Processing folder** | Where FinAgent writes output files (e.g. `~/Documents/FinAgent/processing`) |
| **Dashboard port** | Local port for the web dashboard (default `3001`) |
| **LLM backend** | `ollama` (free, local), `claude` (API key), `open_router` (API key), or `none` |
| **Location lookup** | `nominatim` (OpenStreetMap : free, recommended) or `google_maps` (better local coverage - WIP) |

For native installs, settings are saved to `~/.finagent/config.json`; re-run
the wizard at any time with `finagent --reconfigure`.

> **Docker:** the statements folder, processing folder, and ports come from
> `docker_up.sh` and remain locked in Settings. Other settings persist in the
> host config mount (the `.docker-config` folder by default). Complete or edit
> those fields in the dashboard. To change a mount or published port, stop the
> container and run `docker_up.sh` again with the new option.

## 🧪 Try It With a Demo Statement

No bank statement handy yet? Download this synthetic Bank of America checking
export and import it to see the full dashboard populated with sample
transactions — no real account or bank credentials required:

**[⬇️ Download demo statement (boa_chk_4821_20260101_20260401.csv)](sample_data/boa_chk_4821_20260101_20260401.csv)**

Launch FinAgent, choose **Import bank statements**, pick **Bank of America →
Checking Account**, and upload the downloaded file. Then run the processing
pipeline to see it categorized on the dashboard.

### Item-by-item receipts (Walmart Beta)

Want to see a purchase broken down into its items? Also download the sample
**[Walmart receipt (walmart_demo_receipt.pdf)](sample_data/walmart_demo_receipt.pdf)**.
It is a $7.76 purchase made on 2026-09-19 and matches the
`WAL-MART #3479 ROGERS AR` transaction (09/20/2026) in the demo
statement (July–September 2026), so the two work together. Import the statement first, then open the
**Import** page, scroll to **Receipts**, choose **Walmart**, add the PDF, and run
processing. FinAgent reads the receipt, links it to the matching bank transaction
(same amount, purchase date within ±2 days) and categorizes every item; on the
**Transactions** page that transaction gets an arrow that expands into its items.
Real Walmart receipts (in-store or walmart.com order pages saved as PDF) work the
same way. Receipt reading runs locally on your machine.

See the [changelog](CHANGELOG.md) for recent release highlights.

Application source remains private. Public app releases are distributed as
packaged binaries and Docker images; this repository contains documentation,
sample data, and the read-only demo.

## 🔑 Before You Process: Two Optional Accuracy Boosters

FinAgent is designed to make everyday transaction categorization accurate and
low-maintenance. Its built-in rules and free options work without paid API
keys, but the following services can improve results when statement
descriptions are unclear.

### 1. Claude API: stronger AI categorization

Claude is a hosted AI option for transactions that FinAgent's rules and
Location Engine could not resolve. It generally provides more capable
categorization than a small local model, requires an Anthropic API key, and is
billed by Anthropic based on usage. FinAgent adds no fee and reports an
estimated output-token cost after processing; Anthropic's billing page remains
the source of truth.

A paid API is **not required**. You can instead use Ollama locally at no API
cost, choose a complimentary or paid OpenRouter model, or disable the AI Engine.
The default Ollama model can run on many modern laptops, including Apple silicon,
although performance and accuracy depend on the machine and model.

### 2. Google Places API: richer merchant location matches

FinAgent uses free OpenStreetMap lookup by default and does not require a key.
Google Places can provide broader business coverage for difficult merchant
descriptions, giving the later categorization stages better evidence. It
requires a Google Cloud project with billing enabled. The recommended
**Place API combined flow** checks OpenStreetMap first and calls Google only
when the free lookup has no useful result; accepted matches are cached locally
to reduce repeat requests.

Google sets its own pricing, quotas, and credits, so usage cannot be guaranteed
to cost nothing. FinAgent adds no markup and lets you choose the free,
combined, or direct Google workflow.

<p align="center">
   <a href="https://malfihasan.github.io/financialAgent-public/docs/ai-engine/#set-up-claude"><img src="assets/claude-api-setup-button.svg" alt="How to set up a Claude API key" width="310"></a>
   &nbsp;&nbsp;
   <a href="https://malfihasan.github.io/financialAgent-public/docs/location-engine/#create-and-protect-an-api-key"><img src="assets/google-places-api-setup-button.svg" alt="How to set up a Google Places API key" width="310"></a>
</p>

<p align="center"><strong>In one line:</strong> Google Places helps identify the merchant; Claude helps categorize what remains.</p>

> **Why use both?** Together, richer location evidence and capable AI can make
> categorization more accurate and reduce manual cleanup. They remain optional:
> rules, free OpenStreetMap lookup, and local Ollama processing provide a
> no-API-cost path, while cloud-provider pricing and the final setup choice stay
> entirely under your control.

## 📁 Adding Bank Statements

1. On your bank's export page, download a **CSV** or supported tabular text
   statement. Bank of America checking, savings, and credit card PDFs, and
   American Express and Chase credit card PDFs, are also supported. Other bank
   PDFs, including Chase checking and savings, are not supported.
2. Launch FinAgent and choose **Import bank statements** in the terminal menu.
   This opens the dashboard **Import** page, where you select the bank/account
   and upload the file. The old desktop import window is no longer used.

Advanced users can instead rename the file and place it manually:

| Bank | File naming | Destination folder |
|------|------------|-------------------|
| Bank of America | `chk2026_1234.txt` or `cc2026_5678.csv` | `statements/BOA/CheckingAC/` or `statements/BOA/CreditAC/` |
| American Express | `amex_2026_9999.csv` | `statements/AMEX/CreditAC/` |
| Chase | `chase_2026_0429.csv` | `statements/CHASE/CheckingAC/` or `/CreditAC/` |
| Citi | `citi_2026_3978.csv` | `statements/CITI/CheckingAC/` or `/CreditAC/` |
| US Bank | `usbank_2026_1111.csv` | `statements/USBANK/CheckingAC/` or `/CreditAC/` |

Apple Card, Capital One, and Wells Fargo CSVs can also be added through the
Import page.

> **Tip** — Use `finagent --orgs boa --month 2026-06` to process just one bank
> for one month while testing.

### 🔑 Cloud API keys for terminal runs

Keys saved through FinAgent Settings or `finagent --setup` are loaded
automatically. If you select OpenRouter or Claude only with terminal options
and have not saved its key, export it before starting FinAgent. The pipeline
and dashboard server inherit the variable.

```bash
# macOS / Linux
export OPENROUTER_API_KEY="sk-or-your-key"
finagent --llm-provider open_router --orgs boa

export ANTHROPIC_API_KEY="sk-ant-your-key"
finagent --llm-provider claude --orgs boa
```

```powershell
# Windows PowerShell
$env:OPENROUTER_API_KEY = "sk-or-your-key"
finagent --llm-provider open_router --orgs boa

$env:ANTHROPIC_API_KEY = "sk-ant-your-key"
finagent --llm-provider claude --orgs boa
```

These values apply to the current terminal session. Do not store real keys in
committed scripts.

## ⚙️ Running the Processing Pipeline

```bash
# Process all banks for all available months
finagent --orgs boa,amex,chase,citi,usbank

# Process one bank, one month
finagent --orgs chase --month 2026-06

# Skip the LLM (rules only, fastest)
finagent --orgs boa --no-llm

# Use a specific LLM backend for this run
finagent --orgs amex --llm-provider claude
```

## 📊 Viewing the Dashboard

FinAgent automatically merges processed transactions into one persistent
`dashboard_data/master_transactions.csv` file. No manual file copy is required.
Categories changed on the Transactions page are retained on subsequent runs.

The dashboard starts after normal processing when you approve the launch prompt.
Open **http://localhost:3001** (or your configured port). To open the last view
without processing again, run `finagent --dashboard-only`.

Date arguments create an inclusive dashboard-wide view without deleting older
master data:

```bash
finagent --start-date 20260101 --end-date 20260201
```

A later processing run without date arguments restores the full-history view.

Dashboard master maintenance is intentionally terminal-only:

```bash
finagent --overwrite-dashboard-data
finagent --delete-dashboard-data
```

When exporting a budget month that already exists, FinAgent asks before replacing
the saved archive. Cancelling leaves the existing archive unchanged.

## 🔧 Troubleshooting

**"No transaction CSV found"** — Run normal statement processing to create or
update `dashboard_data/master_transactions.csv`.

**"Ollama not found"** — Install Ollama from [ollama.com](https://ollama.com/) and
pull your chosen model: `ollama pull qwen2.5:3b`.

**Dashboard blank / port conflict** — Check if another process is using the port:
`lsof -i :3001`. Change the port with `finagent --reconfigure`.

**Re-run setup** — `finagent --reconfigure` or `python setup_wizard.py --reconfigure`.

## 🔒 Privacy

FinAgent never asks for online-banking passwords and does not connect directly to
bank accounts. Local or no-LLM configurations keep financial processing on your
machine. If you enable a cloud LLM or external location service, relevant prompt or
lookup data is sent to that provider under its privacy terms.

## 📦 Download

Download the latest build from the
[FinAgent Releases page](https://github.com/malfihasan/financialAgent-public/releases/latest).

See [INSTALL.md](INSTALL.md) for platform requirements, installation, first-run
setup, statement folders, commands, and troubleshooting.

## 📚 Documentation

FinAgent ships with a full offline documentation site — installation,
first-run setup, terminal utilities, profile management, and a configuration
reference. You can also access the documentation online:

- **Online Documentation**: [https://malfihasan.github.io/financialAgent-public/docs/](https://malfihasan.github.io/financialAgent-public/docs/)
- **Local Documentation**: Once FinAgent is running, open
   `http://localhost:<dashboard port + 2>` (port `3003` by default), or use the
   documentation links inside the dashboard's Settings page and footer.

## 💬 Support

Found a bug or need support for another bank? Open an
[issue](https://github.com/malfihasan/financialAgent-public/issues) with your OS,
FinAgent version, expected behavior, and anonymized sample rows when relevant.
Never attach account numbers, credentials, API keys, or unredacted financial data.

FinAgent is free for personal use. You can also support the developer:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/pathoftruth)
[![Ko-fi](https://img.shields.io/badge/Support%20on%20Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/alfihasan)

## ⚖️ License

FinAgent binaries are provided for personal, non-commercial use. Redistribution or
resale is not permitted. See [LICENSE](LICENSE) for complete terms. Source code is
maintained in a private repository.
