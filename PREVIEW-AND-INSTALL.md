# Nishar’s profile cards

1. Open **Mohamednishar-J-Profile-Preview.html** in your browser. It works offline and includes light and dark modes.
2. Back up your current README.md. Copy the new README.md, the profile folder and the profile-cards workflow into your nisharj/nisharj clone. Merge the two ignore rules into an existing .gitignore rather than replacing it.
3. To edit your content, change profile/config.json, then run `node profile/render.mjs` from the repository root. Use Node 22 or newer. No npm dependencies are needed.
4. A portrait is optional. Choose a photo in the preview and save the downloaded avatar-grid.json in the profile folder. Rerender. Your original photo stays on your device, but the pixel portrait will be public if you publish the resulting cards.
5. When you’re happy with it, commit and push the files yourself. Enable Actions if needed and run **Profile cards** in your repository's Actions tab. It uses the built-in token to fetch the contribution calendar and public owned, non-fork repository data, rerenders the cards and commits changes on the checked-out branch. It also runs daily. No data file or personal token belongs in the repository.
6. Dark/light selection and animation depend on GitHub and the viewer’s browser settings. Reduced-motion users see static cards. The bundled preview uses a dated snapshot from your public GitHub page and repository list. Its language breakdown counts public non-fork repositories by their primary language. A successful GitHub Actions run replaces the snapshot with contribution activity and language byte totals. The contribution-streak card is not included.

Design inspired by the supplied contribution-square reference; all personal content is Nishar’s. No changes were pushed.


Tech marks are based on [Skill Icons](https://github.com/tandpfun/skill-icons) and belong to their respective owners.
