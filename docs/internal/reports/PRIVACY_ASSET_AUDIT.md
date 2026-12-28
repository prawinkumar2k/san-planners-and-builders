# Privacy asset audit

Date: 27 December 2026. For: SAN Planners management.

Names, survey numbers and other private values are deliberately not repeated in this file.

## Urgent: the live website still exposes the originals

`www.sanplanners.com` still serves the old version. A read-only check found **24 of the original files** publicly downloadable there (matched by exact file size): all 17 blueprint sheets, 5 DTCP images, 1 FMB image and 1 road layout map. The changes below protect nothing on the live site until a new version is deployed or those files are removed from it.

The originals are also in the Git history (commits up to `387857e`, including `main`). Anyone with access to the repository can retrieve them. Removing them means rewriting history, which needs your approval.

## What was done

- All 69 gallery images were looked at.
- Originals of every affected file are kept in `private-originals/`, a folder on this computer that Git ignores. Back it up somewhere safe: it is not in the repository.
- Public copies of the blueprints were rebuilt by copying only the drawing areas (elevations, floor plans, sections, construction details) onto a blank page. Nothing is blurred or layered, and file metadata is dropped. The tool is `tools/sanitize_blueprints.py`.
- The sanitised sheets were checked by eye. No names, survey numbers, signatures or location plans were seen.

## Blueprint sheets: redacted copies published

Every original sheet contained client or neighbour names, survey or site numbers, location plans and signature boxes.

| Public file (`server/media/projects/blueprint/` and `thumbs/`) | Extra risk in the original | Status |
| --- | --- | --- |
| img1.jpg to img4.jpg | None beyond the above | Redacted |
| img5.jpg, img6.jpg | Commercial building; title block with survey numbers | Redacted |
| img7.jpg | None beyond the above | Redacted |
| img8.jpg | A printed computer file path naming a signature file | Redacted |
| img9.jpg to img17.jpg | None beyond the above | Redacted |

**Approval needed:** even without names, these are drawings made for clients. Confirm that each client agrees to the floor plan being shown.

## Removed from the public site

| Original file | Why | What is needed to publish again |
| --- | --- | --- |
| DTCP/Img1.jpg | Refers to places near Bengaluru; may not be SAN's work | Proof it is SAN's work, client consent |
| DTCP/Img2.jpg | Carries another firm's logo and a project near Karnal | Do not republish unless you hold the rights |
| DTCP/Img3.png | Has a watermark; looks like stock or third-party art | Proof of rights |
| DTCP/Img4.jpeg | Origin unknown | Proof it is SAN's work, client consent |
| DTCP/Img5.jpeg | Refers to places that appear to be outside Tamil Nadu | Proof it is SAN's work, client consent |
| FMB/Img1.jpg, Img2.jpg, Img3.jpg | Village-wide land maps with survey numbers | Approval, and redacted copies |
| 2d/Img6.png | Village road and infrastructure map with street names | Approval to publish |

Their thumbnails were removed too. The DTCP and FMB gallery pages now redirect to the matching service page. The other firm's artwork is also a **copyright risk** while it stays on the live site.

## Kept unchanged

| Files | Finding | To confirm |
| --- | --- | --- |
| 2d/Img1.jpg to Img5.jpg | Only SAN's own title block, with two phone numbers | One of them (ending 56570) is not listed on the website. Is it still correct? |
| interior/ (27 files) | No identifiers. Img24 shows a framed picture of a child that looks like stock art | Rights to the renders |
| exterior/ (11 files) | No identifiers. Img9 repeats a render also used in 2d/Img4 | Client consent for house designs |

## Other images to check

| Image | Question |
| --- | --- |
| Team photo, Jeyalakshmi B | Looks generated or illustrated. Is it a fair picture of the person, and did they agree? |
| Team photo, M. Kalaiarasan | May be edited. Confirm consent. |
| Service card photos for DTCP, Estimation, Documentation, FMB | Stock-style photos. Confirm the right to use them or replace with SAN's own. |
