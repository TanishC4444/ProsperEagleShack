# Firebase database rules

The storefront reads `announcements` and `opportunities` publicly. Editing either collection is restricted to the existing Firebase Auth staff identity `admin@eagleshack.com`, matching auth.js. Other database paths default to denied. The web API key is a public Firebase client identifier, not an administrator credential.

## Test

```sh
npm ci
npm run test:rules
```

Six emulator tests cover public reads, anonymous create/update/delete denial, denial for an ordinary signed-in account, staff writes, and private paths. Tests use a demo project and no production data.

## Deploy

1. Sign in to Firebase Console with an owner of the `eagle-shack` project.
2. Confirm the existing staff user in Authentication uses the email above. If it differs, update the rule identity to the actual authorized UID/claim before deployment.
3. In Realtime Database → Rules for `eagle-shack-default-rtdb`, publish `security/database.rules.json`.
4. Confirm public announcements/opportunities still load. Sign in through the staff page and verify an authorized edit with deliberate test content.

Alternatively, an authorized Firebase CLI session can run `firebase deploy --only database --project eagle-shack`. Committing this file does not deploy the rules. Keep the rules file and the deployed rules aligned.
