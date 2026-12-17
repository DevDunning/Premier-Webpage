# Premier catalog maintenance

The preview at /photo-review is a working list. Decisions are local to the browser and origin. Download the weekly CSV before changing devices. The export contains the complete list, even when the screen is filtered. It does not write to GitHub.

## Weekly review

1. Match each row by record key. Preserve the store reference when recording a different factory model. Keep a separate record for each orderable variant when it needs its own photo or specifications.
2. Use Keep for the planned assortment, Hold for unresolved details and Discontinued when the supplier confirms a model is retired. Track a sold floor sample in Availability. A sold sample can still be orderable.
3. For each selected item, verify model, finish, included pieces, size, dimensions and written permission for website use. Record the asset filename and the location of the permission record. Keep credentials, customer details and private dealer documents out of the repository.
4. Review each category for distinct sizes, finishes and functions. Use a clear room photo followed by individual pieces or important details. Label example configurations. Write a short description from verified specifications.
5. Send back the CSV with corrections and new dealer assets. Apply reviewed changes in a preview commit. A Keep selection alone does not publish anything.

## Source files

- src/data/products.ts holds regular merchandise. Regular listings omit prices.
- src/data/categories.ts defines category cards and curated lists. Bedroom storage also appears in Bedroom. src/lib/catalog.ts handles membership and photo notes.
- src/data/seatingSets.ts links sofas and loveseats. Update the pair if either item is retired.
- src/lib/product-pages.ts lists individually routed products. Remove retired IDs and check existing links before deploying.
- src/data/clearance.ts holds tagged offers and public prices. Verify location, price, condition and sold status each week.
- src/data/photoSources.json is for research. scripts/catalog-photos.mjs fetches external candidates only on Vercel preview builds. Never edit the generated catalogPhotos.json by hand.

## Before publishing

Review existing local assets too. A path or source URL does not establish usage rights. Save licensed photos under public/images/products and update the matching image paths and labels. Remove any superseded candidate entry so the preview and production use the same pictures.

Run npm run check. Test exact SKU searches, paired items, filters, clearance, photo enlargement, calls and directions. Check a narrow phone and a desktop. Compare a build without preview imports to the approved list. Keep production in maintenance until the owner authorizes launch.
