import { createHash, randomBytes } from "node:crypto";

const code = randomBytes(24).toString("base64url");
const hash = createHash("sha256").update(code, "utf8").digest("hex");

console.log("One-time display: save this access code and share it only with intended users:\n");
console.log(code);
console.log("\nAdd this SHA-256 value to Supabase Edge Function Secrets as RESOURCE_CODE_SHA256:\n");
console.log(hash);
console.log("\nDo not commit the access code or hash to GitHub. Run this script again to rotate the code.");
