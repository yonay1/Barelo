# Barelo


Run `npm ci --ignore-scripts` and `npm run build`. Serve dist over HTTP with byte ranges for video. Edit public/index.html for the homepage, public/sounds.html and public/lessons.html for the catalogs, and main.js for the player. Add articles or lesson details with a data-category attribute to include them in search and the category filters. Publishing requires a rebuild. No admin accounts or checkout.

## Assets and privacy

Performance photographs supplied via Google Drive, credited to Idan Horta and MEGATICKETS. Verify promotional rights before publishing. Photos are shown in their original rectangular frames with responsive positioning and edge fades.
Dark mode plays the muted Drive clip from 00:06 to 00:20. Phones and portrait tablets show a photo for 2.5 seconds before each play. Desktop adds Pexels crowd footage (26744501, 26744705, 26744649).
https://www.pexels.com/video/39204687/

Dark mode is the default. The theme button saves a preference in local storage. Daylight uses crowd.mp4. The daylight.js build step embeds each original photo in SVG, with a generated daytime stage, clipped ivory shirt and body layers from the earlier AI edits and an unfiltered copy of the original head region.

The kit, preset and lessons are demonstration content. Space Grotesk is bundled under OFL. The release links open the corresponding tracks on Spotify. Explore on Spotify opens the artist profile. Sound previews play locally.

Light mode retains wordstage.svg and the 16-second crowd reel.

The light-mode reel uses two color-graded Pexels audience clips. The stock footage illustrates the festival atmosphere. It does not document a BARELO performance.
https://www.pexels.com/video/3722010/
https://www.pexels.com/video/3722009/

Theme switching uses paired portrait layers. The files in public/quick are 720px-wide WebP previews of show*.jpg, the rendered noon*.svg files and the video posters. Refresh the corresponding preview whenever replacing an image.

## GitHub Pages

The deployment snapshot is in docs. Refresh it with `npm run pages` after building changes and commit the updated docs directory. Use the main branch and /docs in GitHub Pages settings.
