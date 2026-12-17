# Fixed-code resource download

The public website sends the entered code to a Supabase Edge Function over
HTTPS. The function hashes and checks it on the server, then returns a private
Storage download URL that expires after 60 seconds. The code and archive do not
belong in this GitHub repository.

## 1. Configure the public browser settings

In Supabase, copy the Project URL and publishable key. Put them in
`dist/supabase-config.js`. A publishable key is designed to be visible in
browser code; never put a secret/service-role key there.

## 2. Generate a shared access code

Run this locally from the repository root:

```sh
node scripts/generate-resource-code.mjs
```

The script prints a random access code and its SHA-256 hash. Save the code
somewhere private and distribute it only to intended users. In Supabase, open
**Edge Function Secrets** and save the hash as:

```text
RESOURCE_CODE_SHA256=<the printed hash>
```

Do not commit the generated code or hash. Run the script again and replace the
secret to rotate/revoke the previous code. Use the generated high-entropy code
rather than a short numeric PIN.

## 3. Create the private bucket

Run `setup.sql` in the Supabase SQL Editor. It creates a non-public
`clan-resources` bucket and removes the prior University-email policy.

Upload the private archive to **Storage → clan-resources** as:

```text
clan-resource-pack.zip
```

Never add this archive to the repository, `dist/`, or any GitHub Pages folder.

## 4. Deploy the Edge Function

Install and sign in to the [Supabase CLI](https://supabase.com/docs/guides/cli),
link it to this project, then run:

```sh
supabase functions deploy resource-download --no-verify-jwt
```

The function uses Supabase's server-side secret key to create the signed URL.
Supabase injects that key into the Edge Function environment; it is never
included in the website or repository.

## 5. Publish the website

Commit and push the site changes. GitHub Pages serves the public interface;
Supabase checks the code and signs a 60-second download URL. A fixed code is a
shared credential and can be forwarded, so rotate it if it is shared too
broadly.
