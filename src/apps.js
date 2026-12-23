// Official Anonaconda Code Lab apps: the latest published release of each.
//
// A file is shown as "Verified, official build" only when BOTH
//   - its SHA-256 matches the latest release listed here exactly, and
//   - it is signed with the studio's certificate (STUDIO_CERT_SHA256).
//
// When an app has a new release, replace its `release` entry. Copy the
// SHA-256 from the tagged release's .sha256 file on GitHub, not from a local
// build, and check the new APK's certificate:
//   apksigner verify --print-certs <file>.apk   (Signer #1 certificate SHA-256 digest)

/** SHA-256 of the studio's Android signing certificate, shared by all our apps. */
export const STUDIO_CERT_SHA256 = "4d6cea5894c0d7d8e9ab74bc3a1e9ca547bd40a202b67099af665b297f7a8f47";

export const OFFICIAL_APPS = [
  {
    id: "lead-one-ecg",
    repo: "lead-one-ecg", // github.com/Anonaconda-CodeLab/lead-one-ecg
    name: "Lead One ECG",
    blurb: "ECG recorder for the Polar H10 chest strap.",
    installPage: "https://leadone.anonacondacodelab.com/android.html",
    release: {
      version: "1.8.5",
      file: "LeadOne-ECG-1.8.5.apk",
      sha256: "278c50d93b140efa6f3d83772cd60e950670b2afd4f8f2c1c902172cf4bf9a9b",
    },
  },
  {
    id: "rounds",
    repo: "rounds", // github.com/Anonaconda-CodeLab/rounds
    name: "Rounds",
    blurb: "Workout interval timer.",
    installPage: "https://rounds.anonacondacodelab.com/android.html",
    release: {
      version: "1.4.1",
      file: "Rounds-1.4.1.apk",
      sha256: "f446421f7e130080ee08456c9f0647863b516662b1ecc03ae70a94656955d268",
    },
  },
  {
    id: "still-point",
    repo: "still-point", // github.com/Anonaconda-CodeLab/still-point
    name: "Still Point",
    blurb: "Morning HRV, standing test and calm breathing with a chest strap.",
    installPage: "https://stillpoint.anonacondacodelab.com/android.html",
    release: {
      version: "1.0.3",
      file: "StillPoint-1.0.3.apk",
      sha256: "d615c268ea3c4445d3c4a0e7e599fcb2dde8d4f003b2ffb9943b682de1f6b514",
    },
  },
  {
    id: "unmarked",
    repo: "unmarked", // github.com/Anonaconda-CodeLab/unmarked
    name: "Unmarked",
    blurb: "Removes hidden data from photos and PDFs.",
    installPage: "https://unmarked.anonacondacodelab.com/android.html",
    release: {
      version: "0.1.5",
      file: "Unmarked-0.1.5.apk",
      sha256: "ff26fde879c8d61c5b0fffc23ca0ee27154de0fa2573f7de815c1abb2588fcb4",
    },
  },
  {
    id: "flatbed",
    repo: "flatbed", // github.com/Anonaconda-CodeLab/flatbed
    name: "Flatbed",
    blurb: "Scans documents to clean, searchable PDFs.",
    installPage: "https://flatbed.anonacondacodelab.com/android.html",
    release: {
      version: "1.0.4",
      file: "Flatbed-1.0.4.apk",
      sha256: "6b968c04ec93c6b18e989c27bd0cdbbe4553175cadf34ba4df45197eb7d86bba",
    },
  },
  {
    id: "redact",
    repo: "redact", // github.com/Anonaconda-CodeLab/redact
    name: "Redact",
    blurb: "Cover faces, numbers and text in photos and screenshots before you share them.",
    installPage: "https://redact.anonacondacodelab.com/android.html",
    release: {
      version: "1.0.1",
      file: "Redact-1.0.1.apk",
      sha256: "658ec3b0ecaed12a349c4094726000be34c40d309b37538fb4d99a2ae98cb986",
    },
  },
  {
    id: "remark",
    repo: "remark", // github.com/Anonaconda-CodeLab/remark
    name: "Remark",
    blurb: "Add notes, arrows and shapes to photos and screenshots, then share a clean copy.",
    installPage: "https://remark.anonacondacodelab.com/android.html",
    release: {
      version: "1.0.0",
      file: "Remark-1.0.0.apk",
      sha256: "056e0611584d24129268a637c44e04254dafbbc34818eba8a2812fa794891837",
    },
  },
  {
    id: "renew",
    repo: "renew", // github.com/Anonaconda-CodeLab/renew
    name: "Renew",
    blurb: "Passport, visa, licence and insurance expiry dates, with reminders well ahead.",
    // Android-only: no web app of its own, so its install notes live on the studio site
    installPage: "https://anonacondacodelab.com/renew/",
    release: {
      version: "1.0.0",
      file: "Renew-1.0.0.apk",
      sha256: "12c715866e3eac31cbca3902e88d24ce527c1f7d984f341ce37859f812546522",
    },
  },
];

/**
 * Direct download address of an app's latest APK on GitHub, from its tagged
 * release (tag "v" + version). The page stays put while the file downloads.
 */
export function downloadUrl(app) {
  const { version, file } = app.release;
  return `https://github.com/Anonaconda-CodeLab/${app.repo}/releases/download/v${version}/${file}`;
}

/** Returns { app, release } when the SHA-256 is an app's latest release, or null. */
export function findOfficialBuild(sha256) {
  const wanted = sha256.toLowerCase();
  const app = OFFICIAL_APPS.find((a) => a.release?.sha256.toLowerCase() === wanted);
  return app ? { app, release: app.release } : null;
}

/** True when every signer certificate in the file is the studio's. */
export function isStudioSigned(certs) {
  return Array.isArray(certs) && certs.length > 0 && certs.every((c) => c === STUDIO_CERT_SHA256);
}

export function hasAnyRelease() {
  return OFFICIAL_APPS.some((app) => app.release);
}
