# Putting the new version on your live Netlify site

Update your existing project. Do not create a new one, so your address and domain stay the same.

## Before you start (2 minutes)
1. Log in at https://app.netlify.com and open your existing project.
2. **Turn on the contact form:** open **Forms** and select **Enable form detection**. Do this before deploying.
3. Open **Deploys** and look at how the last deploy was made.
   - It shows a GitHub branch or commit (for example `main@abc123`): follow **Way B**.
   - It was a manual or drag-and-drop upload: follow **Way A**.

## Way A: drag and drop (no coding tools)
1. Download `joseph-portfolio-ready-to-upload.zip` and unzip it (Windows: right-click, Extract all).
2. You get a folder called `site`. Open it and check that `index.html` is directly inside.
3. In Netlify, open your project, then **Deploys**.
4. Scroll to the drag-and-drop box at the bottom and drop the `site` folder on it (the folder, not the zip).
5. Wait for **Published**, then open your site.

## Way B: your site is connected to GitHub
1. Download `joseph-portfolio-source.zip` and unzip it. You get a folder called `portfolio`.
2. Get your repository onto your computer:

       git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git

3. Copy everything **inside** `portfolio` into the repository folder and choose **Replace** when asked.
   Include the files that start with a dot (`.gitignore`, `.nvmrc`).
   If your repository keeps the site in a subfolder, copy into that subfolder.
4. In a terminal inside the repository folder:

       git add .
       git commit -m "New portfolio design with photo and contact form"
       git push

5. Netlify builds by itself. Watch it under **Deploys** until it says **Published**.
   The settings come from `netlify.toml`: build command `npm run build`, publish folder `out`.

## After it is live
1. Open the site on your phone and computer. Press Ctrl+F5 if you still see the old one.
2. Tap every menu link, GitHub and LinkedIn.
3. Send a test message from the contact form. It should appear under **Forms**.
4. **Get messages by email:** **Forms**, **Submission notifications**, **Add notification**, email.
   Use the email address of your Netlify account.

## If something goes wrong
- **Go back to the old site:** **Deploys**, click the previous deploy, then **Publish deploy**.
- **Build failed (Way B):** open the failed deploy and read the last red lines of the log.
- **Form says it was not sent, or nothing appears:** check form detection is on, then deploy again.
- **Page not found:** you dropped the wrong folder. `index.html` must be at its top level.

## Credits
On Netlify's current free plan each published deploy uses 15 of 300 monthly credits, so
group your changes together. Older accounts may be on a different plan.
