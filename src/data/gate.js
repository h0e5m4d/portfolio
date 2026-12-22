/*
  PRIVATE PREVIEW (password page)

  While the portfolio is unfinished, visitors see a password screen
  first. To launch publicly, set `enabled: false` and push. That's all.

  The password is NOT stored here, only its SHA-256 "fingerprint" (hash).
  A hash can't be turned back into the password, so it's fine that this
  repo is public. To change the password, ask Claude, or run in Terminal:
      printf 'your-new-password' | shasum -a 256
  and paste the long code below.

  Honest limit: this is a curtain, not a safe. It keeps casual visitors
  out of an unfinished site, but the page content still ships to the
  browser and sits in the public repo. Don't put real secrets behind it.
*/
export const gate = {
  enabled: true,

  // Hash of the current password.
  passwordHash: '689e4fcd2918173da856d30d285bde81dfa4e73ce6ad28316cd82ea3a6c3053f',

  // Pages that stay open without the password. The imprint must always
  // be reachable, so /legal is open.
  openPaths: ['/legal'],
};
