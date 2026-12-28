# Barelo


Run `npm ci --ignore-scripts` and `npm run build`. Serve dist over HTTP with byte ranges for video. Edit public/index.html for the homepage, public/sounds.html and public/lessons.html for the catalogs, and main.js for the player. Add articles or lesson details with a data-category attribute to include them in search and the category filters. Publishing requires a rebuild. No admin accounts or checkout.

## Assets and privacy

Performance photographs supplied via Google Drive, credited to Idan Horta and MEGATICKETS. Verify promotional rights before publishing. Photos are shown in their original rectangular frames with responsive positioning and edge fades.

The two locally edited 16-second reels use illustrative stock footage. Night sources follow. Pexels license https://www.pexels.com/license/
https://www.pexels.com/video/34059094/
https://www.pexels.com/video/26744501/
https://www.pexels.com/video/26744705/
https://www.pexels.com/video/26744649/
https://www.pexels.com/video/34059053/
https://www.pexels.com/video/39204687/

Dark mode is the default. The theme button saves a preference in local storage. Daylight uses crowd.mp4. The daylight.js build step embeds each original photo in SVG, with a generated daytime stage, clipped ivory shirt and body layers from the earlier AI edits and an unfiltered copy of the original head region.

The kit, preset and lessons are demonstration content. Space Grotesk is bundled under OFL. The inline player loads after opt-in. SoundCloud supplies Mars and Fallout and may collect analytics. The iframe sandbox disallows popups and top navigation.

On screens wider than 760px, except portrait tablets up to 1024px wide, the hero keeps show2.jpg or noon2.svg fixed over the audience footage. On phones and portrait tablets the camera cuts twice per loop between the crowd and the same theme-specific portrait. Reduced motion keeps the spotlight photograph still. The About gallery always uses the original show0.jpg and show3.jpg photos.

The light-mode reel uses two color-graded Pexels audience clips. The stock footage illustrates the festival atmosphere. It does not document a BARELO performance.
https://www.pexels.com/video/3722010/
https://www.pexels.com/video/3722009/

Theme switching uses paired portrait layers. The files in public/quick are 720px-wide WebP previews of show*.jpg, the rendered noon*.svg files and the video posters. Refresh the corresponding preview whenever replacing an image.

## GitHub Pages

The deployment snapshot is in docs. Refresh it with `npm run pages` after building changes and commit the updated docs directory. Use the main branch and /docs in GitHub Pages settings.
