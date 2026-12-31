window.PROJECTS_DATA = [
  {
    id: "dhanpusthak",
    name: "DhanPusthak",
    folder: "daily_finance_app",
    emoji: "🧾",
    version: "2.1.238+4338",
    stack: "Flutter / Dart",
    categories: ["Flutter", "Google Sheets", "AI / ML Kit", "Finance"],
    tagline: "Smart Ledger, Daily Finance Tracker, Debt Ledger, Encrypted Vault, EMI Manager & Itemized Invoice Studio.",
    packageId: "daily_finance_app (com.oprasannakumar / Android)",
    repoUrl: "https://github.com/oprasannakumar/daily_finance_app",
    releasesUrl: "https://github.com/oprasannakumar/daily_finance_app/releases/latest",
    commits: 331,
    sourceFiles: 117,
    lastUpdated: "2026-12-31",
    lastCommit: "fix: narration-aware duplicate detection & instant Personal Transactions sync on save (v2.1.237+4337)",
    storageBackend: "Drift SQLite (dhanpusthak.sqlite) + Dual Google Sheets + JSON File Manager Backup",
    securityModel: "AES-256-CTR + HMAC-SHA256 (PBKDF2), 4-digit PIN & Biometric Lock (local_auth)",
    highlights: [
      "AI Voice, SMS, Bill OCR & UPI Auto-Fill via Gemini & Groq APIs with local mapping fallback",
      "Dual-Flow & Self Transfer accounting, Multi-Account Split Payments & Linked Refunds",
      "Net Liquidity & Allocation Hero Card, Telemetry Gauges, 6M/5Y Cash Flow & PDF/CSV Export",
      "Borrowers Ledger with 3-tab workspace, Settle Up / Revoke & Borrower PDF statements",
      "Jars (Pooled & Goal Funds) with monthly outflow targets & Alerts/Reminders",
      "Encrypted Custom Vault with reorderable fields, conditional rules & per-record Repeat alerts",
      "Invoice Studio & Grocery_DB historical dealer price catalog",
      "Credit Card EMI Manager (3-36m reducing-balance amortization + 18% GST)",
      "4-Edge Quick-Switch Floating Pill & 10-Workspace Command Hub"
    ],
    dependencies: [
      "drift ^2.36.0", "sqlite3_flutter_libs", "flutter_secure_storage ^11.2.0",
      "google_sign_in ^6.3.0", "google_mlkit_text_recognition ^0.15.0",
      "local_auth ^2.3.0", "crypto ^3.0.8", "pdf ^3.13.1", "printing ^5.15.1",
      "flutter_contacts ^2.6.0", "quick_actions ^1.1.1"
    ],
    schemaTitle: "Dual Google Sheets + Drift SQLite",
    schemaItems: [
      { key: "Full Statement", desc: "Master transaction journal (all flows, split breakdowns, self-transfers, jar & settlement metadata)" },
      { key: "Monthly Transaction", desc: "Personal P&L statement (personal shares & standard transactions)" },
      { key: "Self Transfer / Loans", desc: "Dedicated account-to-account transfer log & borrower debt ledger" },
      { key: "Cash Matrix / Credit Cards / Billing", desc: "Denomination ledger, card spend/repayment & billing cycles" },
      { key: "Account Balances / Active_EMIs / Config", desc: "Live balances, EMI amortization schedules, Jars, Vault & security metadata" },
      { key: "Grocery_DB (Invoice & Dealer_Prices)", desc: "Itemized receipt lines with borrower splits & historical dealer pricing" }
    ],
    privacyPolicy: {
      effectiveDate: "December 20, 2026",
      summary: "DhanPusthak is an offline-first personal finance application. Your financial data belongs to you and is stored locally on your device by default.",
      sections: [
        {
          title: "1. Data We Process & Why",
          items: [
            "SMS Messages (READ_SMS, RECEIVE_SMS): Used solely to detect incoming bank/UPI transaction alerts and pre-fill transaction entries. SMS content is processed locally on your device.",
            "Camera & Photos: Used when you scan receipts or share payment screenshots for transaction extraction.",
            "Contacts: Used only when you explicitly pick a contact for split-expense or borrower tracking.",
            "Google Account, Sheets & Drive: Optional. If you connect a Google account, DhanPusthak uses spreadsheets and drive.file scopes to sync your transactions and balances to your own Google Sheet.",
            "Gemini / Groq AI Parsing: Optional. If you supply your own API key and trigger AI parsing, the selected receipt image or SMS text is sent directly to Google Gemini or Groq for extraction.",
            "Encrypted Vault: Optional passphrase-protected AES-256-CTR + HMAC-SHA256 storage for sensitive records."
          ]
        },
        {
          title: "2. Security",
          items: [
            "App Lock PINs are hashed with salted PBKDF2-HMAC-SHA256 (100,000 iterations) and stored in Android Keystore via flutter_secure_storage.",
            "User-supplied AI API keys and Vault biometric key-wrap material are stored in Android Keystore."
          ]
        },
        {
          title: "3. Data Deletion",
          items: [
            "Using Delete Account & Local Data in the app disconnects your Google account and erases all local transactions, settings, and Keystore secrets from your device.",
            "Any Google Sheet previously synced to your personal Google Drive remains in your Drive until you delete it from Google Drive."
          ]
        },
        {
          title: "4. Contact",
          items: [
            "For privacy questions or data deletion inquiries, contact oprasannak@gmail.com or open an issue in the DhanPusthak repository."
          ]
        }
      ]
    }
  },
  {
    id: "tetherpass",
    name: "TetherPass",
    folder: "card_vault",
    emoji: "🛡️",
    version: "2.2.1+4036",
    stack: "Flutter / Dart",
    categories: ["Flutter", "Security", "AI / ML Kit"],
    tagline: "Zero-Knowledge Password, Payment Card & Bank Account Manager with Biometric Security & Mobile-Tethered Autofill.",
    packageId: "com.oprasannakumar.tetherpass",
    repoUrl: "https://github.com/oprasannakumar/TetherPass",
    releasesUrl: "https://github.com/oprasannakumar/TetherPass/releases/latest",
    commits: 167,
    sourceFiles: 59,
    lastUpdated: "2026-12-31",
    lastCommit: "chore(deps): upgrade compatible dependencies and bump version to 2.2.1+4036",
    storageBackend: "SQLite (sqflite) + Google Drive hidden drive.appdata + Offline Encrypted JSON",
    securityModel: "AES-256-GCM (12-byte IV) local + PBKDF2-HMAC-SHA256 (600,000 iters) V3 envelope + Android Keystore",
    highlights: [
      "Zero-Knowledge Master Password & Recovery Key with Biometric Fingerprint/Face gating",
      "Secure Scrambled Keyboard blocking 3rd-party keyboards, clipboard & predictions (Auto-Shuffle)",
      "Multi-Account NetBanking with multiple account numbers & IFSC codes",
      "Card Scanner via Google ML Kit OCR & Contactless NFC reading (nfc_manager)",
      "Native Android Autofill Service across apps & mobile browsers",
      "Embedded Chrome/Edge MV3 Extension .zip exporter directly inside the mobile app",
      "Real-time Google Drive control plane handshake for desktop browser autofill"
    ],
    dependencies: [
      "local_auth ^2.3.0", "sqflite ^2.3.2", "encrypt ^5.0.3", "crypto ^3.0.3",
      "flutter_secure_storage ^9.2.2", "google_sign_in ^6.2.1", "googleapis ^13.2.0",
      "google_mlkit_text_recognition ^0.17.1", "nfc_manager ^4.2.1", "mobile_scanner 7.5.0",
      "provider ^6.1.2"
    ],
    schemaTitle: "Zero-Knowledge Vault & Drive Handshake",
    schemaItems: [
      { key: "Local SQLite + Keystore", desc: "Sensitive fields encrypted with AES-256-GCM using hardware-backed Android Keystore key" },
      { key: "V3 Cloud & Offline Backups", desc: "PBKDF2-HMAC-SHA256 (600,000 iterations) + AES-256-GCM envelope encryption" },
      { key: "drive.appdata Handshake", desc: "card_vault_access_request.json coordinates PENDING -> Biometric Approve -> Session Active" }
    ],
    privacyPolicy: {
      effectiveDate: "December 20, 2026",
      summary: "TetherPass is a privacy-first password, payment card, and bank account vault with an optional companion Chrome/Edge browser extension. We do not operate backend servers, serve ads, sell data, or collect analytics.",
      sections: [
        {
          title: "1. Data Stored Locally on Your Device",
          items: [
            "All vault entries—including payment card numbers, CVVs, expiration dates, bank account numbers, IFSC codes, login credentials, and 2FA TOTP secrets—are encrypted locally using AES-256-GCM with per-record random 12-byte IVs.",
            "Local encryption keys are stored in hardware-backed Android Keystore (FlutterSecureStorage).",
            "Master Passkeys, Duress PINs, and Recovery Keys are never stored in plaintext; only salted PBKDF2-HMAC-SHA256 hashes are saved locally.",
            "The developer has zero access to your local vault data."
          ]
        },
        {
          title: "2. Google Sign-In & Google Drive App Data (drive.appdata)",
          items: [
            "Identity Data: Your Google account email, display name, and profile photo are read strictly to display your linked account in the App and extension.",
            "Cloud Storage: Encrypted V3 vault backups (PBKDF2-HMAC-SHA256 600,000 iterations + AES-256-GCM) and device-pairing files are stored exclusively inside your own Google Drive hidden appDataFolder.",
            "Optional Breach Check (HaveIBeenPwned k-Anonymity): Only the first 5 characters of the SHA-1 hash are sent to api.pwnedpasswords.com/range/. Plaintext passwords and full hashes never leave your device."
          ]
        },
        {
          title: "3. Sensitive Device Permissions",
          items: [
            "Camera (CAMERA): Used strictly on-demand for on-device ML Kit card OCR or QR code scanning. No images or video are saved or uploaded.",
            "NFC (NFC): Used strictly on-demand when tapping a contactless card to read public card number/expiry metadata locally.",
            "Biometrics (USE_BIOMETRIC): Handled by Android BiometricPrompt; biometric templates never leave secure hardware.",
            "Android Autofill Service (BIND_AUTOFILL_SERVICE): Opt-in autofill across apps and browsers while unlocked in memory."
          ]
        },
        {
          title: "4. Data Retention & Deletion",
          items: [
            "Delete Cloud & Account Data: Open Settings -> Delete Cloud & Account Data to erase all backups, device registrations, and pairing files from Google Drive appDataFolder and revoke access.",
            "Delete Local Vault: Use Settings -> Wipe Local Vault or uninstall the app to remove all local encrypted data and Keystore keys.",
            "Contact: Open an issue on GitHub (github.com/oprasannakumar/TetherPass/issues) or email oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "tetherpass-extension",
    name: "TetherPass Autofill Extension",
    folder: "card_vault_extension",
    emoji: "🧩",
    version: "1.2.2",
    stack: "Chrome MV3 / JavaScript",
    categories: ["Browser Extension", "Security"],
    tagline: "Manifest V3 Windows Chrome/Edge companion for domain-aware password & payment card autofill gated by phone biometrics.",
    packageId: "Manifest V3 Extension (OAuth2 + Drive AppData)",
    repoUrl: "https://github.com/oprasannakumar/TetherPass",
    releasesUrl: "https://github.com/oprasannakumar/TetherPass/releases/latest",
    commits: null,
    sourceFiles: 11,
    lastUpdated: "2026-11-27",
    lastCommit: "Bundled with TetherPass v1.2.2 extension release",
    storageBackend: "Volatile RAM Cache (background.js) + Google Drive API v3 (drive.appdata)",
    securityModel: "Pure WebCrypto AES-256-CBC / PBKDF2 decryption; plaintext wiped on lock/expiry",
    highlights: [
      "Webpage & Domain Autofill with floating inline suggestion chips (content.js / content.css)",
      "Real-Time Mobile Push Confirmation — sends instant biometric approval prompt to phone",
      "Multi-Device Smart Routing — target a specific phone or broadcast to all devices",
      "Volatile RAM Cache — decrypted credentials never touch disk in the browser",
      "Includes test_payment_page.html for offline autofill verification"
    ],
    dependencies: [
      "Manifest V3 Service Worker", "WebCrypto API", "Google Identity OAuth2",
      "Google Drive API v3", "QRCode.js"
    ],
    schemaTitle: "Browser Extension Architecture",
    schemaItems: [
      { key: "background.js", desc: "MV3 service worker managing volatile RAM cache and mobile session lifecycle" },
      { key: "crypto_utils.js", desc: "Pure WebCrypto PBKDF2 & AES decryption matching mobile vault format" },
      { key: "drive_client.js", desc: "Google Drive API v3 client for drive.appdata sync & push handshake" },
      { key: "content.js / popup.js", desc: "Inline autofill chips on web forms & real-time push handshake popup" }
    ],
    privacyPolicy: {
      effectiveDate: "December 20, 2026",
      summary: "The TetherPass Autofill Extension is a Manifest V3 browser companion that decrypts your TetherPass vault strictly in volatile memory after biometric approval on your mobile device.",
      sections: [
        {
          title: "1. Volatile Memory & Zero Disk Persistence",
          items: [
            "Decrypted passwords, payment cards, and bank credentials are held strictly in volatile RAM inside the Manifest V3 service worker.",
            "All plaintext data in memory is automatically wiped when the mobile vault session locks or expires."
          ]
        },
        {
          title: "2. Permissions & Google Drive Access",
          items: [
            "identity & drive.appdata / drive.file: Used solely to read your encrypted TetherPass backup and coordinate the biometric approval handshake with your phone.",
            "activeTab & storage: Used to match the active webpage domain against your saved credentials and store non-sensitive extension preferences.",
            "No browsing history, analytics, or telemetry are ever collected or transmitted to third parties."
          ]
        },
        {
          title: "3. Contact",
          items: [
            "For privacy questions, contact oprasannak@gmail.com or github.com/oprasannakumar/TetherPass/issues."
          ]
        }
      ]
    }
  },
  {
    id: "apartment-maintenance",
    name: "Apartment Maintenance Manager",
    folder: "apartment_maintenance_app",
    emoji: "🏢",
    version: "1.0.0+1",
    stack: "Flutter / Dart",
    categories: ["Flutter", "Google Sheets", "Finance"],
    tagline: "Apartment society finance manager with flat maintenance grid, carry-forward occupancy, exigency drives & resident view-only mode.",
    packageId: "com.apartment.maintenance.v2",
    repoUrl: "https://github.com/oprasannakumar/apartment-maintenance-app",
    releasesUrl: "https://github.com/oprasannakumar/apartment-maintenance-app/releases",
    commits: 12,
    sourceFiles: 42,
    lastUpdated: "2026-12-20",
    lastCommit: "Add universal blocks, floor conventions (GF/Cellar), and flat naming styles",
    storageBackend: "SharedPreferences JSON (offline-first) + Google Sheets API v4 & Drive API v3",
    securityModel: "Google OAuth 2.0 + Read-Only Resident Mode (5s auto-refresh via Sheet ID)",
    highlights: [
      "Floor-by-floor 4-column flat grid with universal blocks, GF/Cellar & ascending/descending toggle",
      "Per-month occupancy (Owner / Tenant / Vacant) with automatic forward carry-over",
      "Previous-month occupancy fee calculation, Mark All Paid & WhatsApp/SMS report sharing",
      "Categorized Expense Logs with optional linking to Exigency Funds",
      "Ad-hoc Exigency Collections with presets (Borewell, Lift Inverter, Painting, CCTV)",
      "Owner, Tenant & Important Contacts directory with one-tap tel: dialing",
      "Resident View-Only Mode joining via Sheet ID or aptmaint://join deep link"
    ],
    dependencies: [
      "provider ^6.1.2", "intl ^0.20.2", "shared_preferences ^2.3.5",
      "share_plus ^10.1.4", "google_sign_in ^6.2.2", "http ^1.2.2", "url_launcher ^6.3.1"
    ],
    schemaTitle: "Apartment Maintenance Backup (Google Sheets)",
    schemaItems: [
      { key: "Settings & Flats", desc: "Society config, universal blocks, rates, owner/tenant contacts & default occupancy" },
      { key: "Maintenance", desc: "All months (yyyy-MM) with payment status, mode, date paid & remarks (RAW input)" },
      { key: "Expenses & Exigency_Index", desc: "Categorized society expenses & ad-hoc exigency fund index + per-fund sheets" },
      { key: "Important_Contacts", desc: "Service directory (Electrician, Plumber, Lift Maintenance, Watchman)" }
    ],
    privacyPolicy: {
      effectiveDate: "December 20, 2026",
      summary: "Apartment Maintenance Manager stores society maintenance, flat occupancy, expense logs, and contact directories locally on your device and optionally syncs them to your own Google Sheet.",
      sections: [
        {
          title: "1. Data Stored & Processed",
          items: [
            "Society & Flat Records: Society name, flat numbers, monthly maintenance payments, expense logs, and exigency fund records are saved locally via SharedPreferences.",
            "Resident & Service Contacts: Owner names, tenant names, phone numbers, and important service contacts are stored solely for society management and one-tap tel: dialing.",
            "Google Sheets & Drive Sync: Optional. When connected, data is synced to the admin's personal Google Sheet (Apartment Maintenance Backup) using Google OAuth 2.0."
          ]
        },
        {
          title: "2. Resident Read-Only Mode",
          items: [
            "Residents who join via a shared Sheet ID can only view society records; all write, edit, and delete controls are disabled."
          ]
        },
        {
          title: "3. Data Deletion & Contact",
          items: [
            "Uninstalling the app removes all local SharedPreferences data; admins can delete the synced Google Sheet directly in Google Drive.",
            "Contact: oprasannak@gmail.com"
          ]
        }
      ]
    }
  },
  {
    id: "policy-portfolio-dashboard",
    name: "Policy Portfolio Dashboard",
    folder: "policy_portfolio_dashboard",
    emoji: "📊",
    version: "2.2.5+3",
    stack: "Flutter / Dart",
    categories: ["Flutter", "Google Sheets", "Finance"],
    tagline: "Cross-platform Flutter (Android & Web) insurance policy tracker with KPIs, Monthly Eligibility tab, Card/Table views & multi-format exports.",
    packageId: "policy_portfolio_dashboard",
    repoUrl: "https://github.com/oprasannakumar/policy-portfolio-analytics",
    releasesUrl: null,
    commits: 8,
    sourceFiles: 23,
    lastUpdated: "2026-12-31",
    lastCommit: "feat: New UI redesign, Monthly tab, Payment Months (col O), Card view & OAuth token cache (v2.2.5+3)",
    storageBackend: "Google Sheets API v4 (Policy Portfolio Master) + OAuth Token Cache",
    securityModel: "Google Sign-In OAuth 2.0 (google_sign_in ^7.2.0 + googleapis_auth)",
    highlights: [
      "Overview Dashboard with compact KPI cards, Plan Code / Mode / Status charts & Upcoming Follow-ups",
      "Monthly Tab listing policies eligible in Jan-Dec via Payment Months (column O)",
      "Responsive Table (data_table_2) and Card views with multi-select column-header filters",
      "Long-press card actions (Mark as Paid, Edit, Delete) & Follow Up toggle",
      "Unified Share & Export to CSV, XLS, XLSX, PDF & PNG",
      "Automatic migration from 14-column sheets (A2:N) to 15 columns (A2:O)"
    ],
    dependencies: [
      "flutter_riverpod ^3.5.0", "go_router ^18.2.0", "fl_chart ^1.3.2",
      "data_table_2 ^3.0.0", "google_sign_in ^7.2.0", "googleapis ^19.0.0",
      "excel ^4.0.6", "pdf ^3.12.0", "csv ^8.1.0", "share_plus ^13.3.1"
    ],
    schemaTitle: "Policy Portfolio Master (Policies!A1:O1)",
    schemaItems: [
      { key: "A–E", desc: "Policy Number, Policyholder Name, Date of Birth, DOC, Plan Code" },
      { key: "F–J", desc: "Policy Term, PPT, Mode (Yearly/Half-Yearly/Quarterly/Monthly/Single), Sum Assured, Premium" },
      { key: "K–O", desc: "FUP, Policy Status, Custom Tag, Last Paid, Payment Months (Jan..Dec derived from DOC + Mode)" }
    ],
    privacyPolicy: {
      effectiveDate: "December 31, 2026",
      summary: "Policy Portfolio Dashboard connects directly to your own Google Drive and Google Sheets account to display and manage your insurance policy portfolio without any developer-owned backend servers.",
      sections: [
        {
          title: "1. Google Sign-In & Sheets Access",
          items: [
            "Uses Google OAuth 2.0 to read and update your Policy Portfolio Master spreadsheet.",
            "OAuth tokens are cached locally for session convenience and are never transmitted to third-party servers."
          ]
        },
        {
          title: "2. Exports & Sharing",
          items: [
            "CSV, XLS, XLSX, PDF, and PNG exports are generated locally on your device and shared only when you explicitly invoke the Share action."
          ]
        },
        {
          title: "3. Contact",
          items: [
            "For privacy questions, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "policy-portfolio-analytics",
    name: "Policy Portfolio & Follow-up Analytics",
    folder: "policy-portfolio-analytics",
    emoji: "🐍",
    version: "V1.7",
    stack: "Python / Streamlit",
    categories: ["Python / Web", "Finance"],
    tagline: "Local Streamlit web application for analyzing Excel policy master workbooks (.xlsx/.xlsm) with Plotly charts & CSV/Excel exports.",
    packageId: "Streamlit Web App (localhost:8501)",
    repoUrl: "https://github.com/Jithugk-95/policy-portfolio-analytics",
    releasesUrl: null,
    commits: 6,
    sourceFiles: 2,
    lastUpdated: "2026-12-13",
    lastCommit: "Merge pull request #1 from Jithugk-95/develop",
    storageBackend: "In-memory pandas DataFrames from .xlsx / .xlsm master workbook",
    securityModel: "Single-user local execution (no DB, no external persistence)",
    highlights: [
      "Policy-level portfolio reporting & multi-policyholder search",
      "Identifies follow-up placeholders where name exists but policy number is missing",
      "Premium, plan, payment-mode, policy-status & FUP due-month analysis",
      "Family or business grouping via Custom Tags & paginated downloadable reports"
    ],
    dependencies: ["streamlit", "pandas", "openpyxl", "plotly"],
    schemaTitle: "In-Memory Workbook Processing",
    schemaItems: [
      { key: "app.py", desc: "Main Streamlit UI, filtering, FUP tracking, Plotly charts & Excel/CSV export" },
      { key: "run_windows.bat", desc: "Windows launcher script using local .venv" }
    ],
    privacyPolicy: {
      effectiveDate: "December 13, 2026",
      summary: "Policy Portfolio & Follow-up Analytics is a single-user local Streamlit application that processes Excel workbooks strictly in memory.",
      sections: [
        {
          title: "1. Zero Persistence & Local Processing",
          items: [
            "Uploaded .xlsx / .xlsm workbooks are processed in memory using pandas DataFrames.",
            "No database is used, and no workbook data or custom tags are transmitted outside your local machine."
          ]
        },
        {
          title: "2. Contact",
          items: [
            "For questions, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "kiranacompare",
    name: "KiranaCompare",
    folder: "KiranaCompare",
    emoji: "🛒",
    version: "1.0",
    stack: "Kotlin / Jetpack Compose",
    categories: ["Android / Kotlin", "Firebase", "Maps"],
    tagline: "Crowdsourced local kirana grocery price comparison Android app with offline Room cache, Demo Mode, Maps & price history charts.",
    packageId: "com.kiranacompare.app",
    repoUrl: null,
    releasesUrl: null,
    commits: null,
    sourceFiles: 51,
    lastUpdated: "2026-12-22",
    lastCommit: "Local Android project",
    storageBackend: "Room Local Cache + Firebase Firestore & Firebase Storage",
    securityModel: "Firebase Auth (Email/Password & Phone OTP) + Instant Offline Demo Mode",
    highlights: [
      "Store Registry via Room + optional Google Places auto-detection & manual coordinates",
      "Multi-step Price Logging with autocomplete, unit chips, validation & bill photo",
      "Side-by-side store comparison highlighting cheapest nearby store",
      "Filters by max distance slider, price range & recency (7d / 30d / all time)",
      "Community Trust: 1-5 star ratings, upvote/downvote logs & flagging",
      "Interactive Compose Canvas price history chart per store & Material 3 Dark Mode"
    ],
    dependencies: [
      "Jetpack Compose + Material 3", "Room", "Firebase Auth / Firestore / Storage",
      "Google Maps SDK for Android", "Places API (New)"
    ],
    schemaTitle: "Offline-First Room + Firestore Sync",
    schemaItems: [
      { key: "Room Database", desc: "Pre-seeded neighborhood sample kirana data for zero-config Demo Mode" },
      { key: "Firestore & Storage", desc: "Stores, crowdsourced item price logs, ratings & optional bill photos" }
    ],
    privacyPolicy: {
      effectiveDate: "December 22, 2026",
      summary: "KiranaCompare helps users compare local grocery prices using an offline-first Room cache and optional Firebase & Google Maps integrations.",
      sections: [
        {
          title: "1. Account, Location & Price Logs",
          items: [
            "Authentication: Supports optional Email/Password or Phone OTP via Firebase Auth, or offline Demo Mode with zero account required.",
            "Location: Used only to calculate distances to nearby kirana stores or auto-detect stores via Google Places, with manual area fallback.",
            "User Contributions: Submitted store prices, ratings, and optional bill photos are stored in Firebase Firestore and Firebase Storage when connected."
          ]
        },
        {
          title: "2. Contact",
          items: [
            "For privacy or data removal requests, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "invoice-extractor",
    name: "InvoiceExtractor",
    folder: "invoice-extractor-android",
    emoji: "📄",
    version: "1.0",
    stack: "Kotlin / Jetpack Compose",
    categories: ["Android / Kotlin", "AI / ML Kit"],
    tagline: "Android Jetpack Compose app for extracting structured invoice data using Google ML Kit Text Recognition & encrypted local storage.",
    packageId: "com.invoiceextractor.app",
    repoUrl: null,
    releasesUrl: null,
    commits: null,
    sourceFiles: 14,
    lastUpdated: "2026-11-27",
    lastCommit: "Local Android project (compileSdk 35 / minSdk 24)",
    storageBackend: "Local Android Encrypted Storage (androidx.security:security-crypto)",
    securityModel: "AndroidX Security Crypto (EncryptedSharedPreferences / MasterKey)",
    highlights: [
      "On-device OCR using Google ML Kit Text Recognition (16.0.1)",
      "Structured JSON parsing with kotlinx-serialization-json (1.7.3)",
      "HTTP integration via OkHttp 4.12.0 & Material 3 Compose UI"
    ],
    dependencies: [
      "Jetpack Compose BOM 2024.10.01", "google-mlkit:text-recognition 16.0.1",
      "okhttp 4.12.0", "kotlinx-serialization-json 1.7.3", "security-crypto 1.1.0-alpha06"
    ],
    schemaTitle: "Android OCR Pipeline",
    schemaItems: [
      { key: "ML Kit OCR", desc: "Extracts raw text blocks from captured or imported invoice images" },
      { key: "Security Crypto", desc: "Protects API keys and extracted local configuration on-device" }
    ],
    privacyPolicy: {
      effectiveDate: "November 27, 2026",
      summary: "InvoiceExtractor performs optical character recognition on-device using Google ML Kit and protects local settings with AndroidX Security Crypto.",
      sections: [
        {
          title: "1. On-Device OCR & Encrypted Storage",
          items: [
            "Invoice images are processed locally via Google ML Kit Text Recognition.",
            "Configuration values and keys are encrypted on-device using AndroidX Security Crypto (EncryptedSharedPreferences)."
          ]
        },
        {
          title: "2. Contact",
          items: [
            "For privacy questions, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "vl-home-foods",
    name: "VL Home Foods",
    folder: "VL-Home-Foods",
    emoji: "🍱",
    version: "1.0",
    stack: "Kotlin / Jetpack Compose",
    categories: ["Android / Kotlin", "Firebase", "AI / ML Kit"],
    tagline: "WhatsApp Train Pre-Order alert listener, loud siren & text-to-speech order announcer for Vijaya Laxmi Home Foods.",
    packageId: "com.aistudio.vijayalaxmifoods.wrdkx",
    repoUrl: null,
    releasesUrl: null,
    commits: null,
    sourceFiles: 33,
    lastUpdated: "2026-10-30",
    lastCommit: "AI Studio Android build (compileSdk 36 / minSdk 24)",
    storageBackend: "Firebase Firestore (firestore.rules + firebase-blueprint.json)",
    securityModel: "Firebase Security Rules + Server-Side Gemini API + Secrets Gradle Plugin",
    highlights: [
      "Listens for WhatsApp Train Pre-Order notifications & triggers loud siren alert",
      "Text-to-Speech (TTS) order announcer for hands-free kitchen awareness",
      "Server-side Gemini API capability for intelligent order parsing",
      "Includes Firestore rules & automated firestore.test.js test suite"
    ],
    dependencies: [
      "Jetpack Compose", "Google Services / Firebase", "KSP",
      "Secrets Gradle Plugin", "Server-Side Gemini API"
    ],
    schemaTitle: "Firebase + Order Alert Pipeline",
    schemaItems: [
      { key: "firestore.rules & blueprint", desc: "Validated Firestore schema and security rules with JS unit tests" },
      { key: "Alert Engine", desc: "Notification listener -> Gemini parsing -> Loud Siren + TTS announcement" }
    ],
    privacyPolicy: {
      effectiveDate: "October 30, 2026",
      summary: "VL Home Foods is an internal kitchen operations app for Vijaya Laxmi Home Foods that detects train pre-order notifications and announces orders via siren and text-to-speech.",
      sections: [
        {
          title: "1. Notification & Order Processing",
          items: [
            "Notification Listener: Monitors incoming WhatsApp order notifications strictly to trigger kitchen alerts and TTS announcements.",
            "Order Storage & AI Parsing: Order records are governed by Firebase Firestore security rules and parsed using server-side Gemini API calls."
          ]
        },
        {
          title: "2. Contact",
          items: [
            "For privacy questions, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  },
  {
    id: "whatsapp-forwarder",
    name: "WhatsApp Forwarder",
    folder: "WhatsAppForwarder",
    emoji: "💬",
    version: "1.0",
    stack: "Kotlin / Jetpack Compose",
    categories: ["Android / Kotlin"],
    tagline: "Lightweight Android Jetpack Compose utility for WhatsApp message forwarding workflows (minSdk 26 / targetSdk 37).",
    packageId: "com.example.whatsappforwarder",
    repoUrl: null,
    releasesUrl: null,
    commits: null,
    sourceFiles: 8,
    lastUpdated: "2026-10-19",
    lastCommit: "Android Studio project (release optimization enabled)",
    storageBackend: "Local Android preferences/runtime",
    securityModel: "Standard Android sandboxed permissions",
    highlights: [
      "Built with Jetpack Compose + Material 3",
      "Release build optimization enabled for androidx, kotlin & kotlinx scopes",
      "Targets Android SDK 37 (minSdk 26)"
    ],
    dependencies: [
      "Jetpack Compose", "Material 3", "AndroidX Core KTX", "Lifecycle Runtime KTX"
    ],
    schemaTitle: "Project Structure",
    schemaItems: [
      { key: "app/src/main", desc: "Compose UI and Android forwarding components" }
    ],
    privacyPolicy: {
      effectiveDate: "October 19, 2026",
      summary: "WhatsApp Forwarder is a lightweight local Android utility operating within standard Android sandboxed permissions with no external backend or analytics.",
      sections: [
        {
          title: "1. Local-Only Operation",
          items: [
            "All forwarding workflows run locally on the device.",
            "No personal messages, contacts, or telemetry are collected or transmitted to developer servers."
          ]
        },
        {
          title: "2. Contact",
          items: [
            "For privacy questions, contact oprasannak@gmail.com."
          ]
        }
      ]
    }
  }
];
