# Samdani Portfolio - workflow

## Run it locally

1. Open Terminal.
2. Run `cd ~/Desktop/myportfolio`.
3. Run `python3 -m http.server 8000`.
4. Visit `http://localhost:8000` in your browser.

## Add your media later

1. Put your profile image in `assets/images/` and name it `profile.jpg`.
2. Put project images in the same folder (for example `ev-project.jpg`).
3. Put a project video in `assets/videos/` (for example `ev-simulation.mp4`).
4. In `index.html`, replace each `media-placeholder` or `portrait-placeholder` block with an `<img>` or `<video controls>` element. Example:

```html
<video controls poster="assets/images/ev-project.jpg">
  <source src="assets/videos/ev-simulation.mp4" type="video/mp4" />
</video>
```

## Personalize before publishing

- Replace the LinkedIn URL in the footer with your exact public LinkedIn profile URL.
- Add your résumé PDF to this folder and add a “Download résumé” button if you want one.
- Update project wording and measurable results whenever they change.

## Publish

The quickest free option is GitHub Pages:

1. Create a new GitHub repository named `myportfolio`.
2. Upload the entire contents of this folder.
3. In the repository, open **Settings → Pages** and deploy from the `main` branch.
4. GitHub gives you a live URL to share.

You can also drag this folder into Netlify Drop for a quick deployment.
