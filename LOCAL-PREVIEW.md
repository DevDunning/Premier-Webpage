# Local preview

Run `npm ci`, then `npm run dev`, and open http://localhost:3000.
Development and Vercel Preview builds show the full site by default. Public production builds stay in maintenance mode until explicitly opened.
Set `MAINTENANCE_MODE=false` in the hosting environment only when ready to launch.
Set `MAINTENANCE_MODE=true` to preview the maintenance screen locally.

Clearance inventory belongs in
`src/data/clearance.ts`: add a unique ID, name, description, local image path,
image alt text, fixed dollar price, showroom (`mckenzie` or `unionCity`), and
status (`available` or `sold`). An empty inventory displays an honest coming-soon
message. Sold items display their status without a purchase inquiry button.

The hero uses resized WebP photos; original PNG photos remain available as source
assets. Duplicate photos are omitted from the slideshow.

Run `npm run check` before publishing changes.

## Walkthrough and launch

For a production-style preview in PowerShell, run the following in the project directory.

```powershell
$env:MAINTENANCE_MODE = 'false'
$env:PREVIEW_NOINDEX = 'true'
npm run check
npm run start -- --hostname 127.0.0.1 --port 3102
```

Open http://127.0.0.1:3102. On the homepage, use Shop by room and Find a Showroom. In Living Room, filter for table lamps, then reset and search by an item number. Open a sofa and loveseat set and compare the three views. In Clearance, expand a gallery and check the extra offers. Finish by reviewing phone links, directions, and cookie preferences.

Set the host's production build to `MAINTENANCE_MODE=false` once the approved inventory and clearance details are ready. Vercel Preview deployments with system environment variables enabled automatically get noindex headers and metadata. If that project setting is unavailable, set both `MAINTENANCE_MODE=false` and `PREVIEW_NOINDEX=true` in the Preview environment only. Use `PREVIEW_NOINDEX=true` for local or other review builds and leave it unset for the public release. The settings are applied at build time. Analytics runs only on the Premier Furniture production domain after consent. Smoke-test the public domain and its sitemap after deployment.

### Share the review deployment

Deploy from a non-production branch and check the deployment is marked **Preview** in Vercel. Turn on Vercel Deployment Protection for the preview and use **Share** to invite reviewers. Check the link in a signed-out window before sending it. The production branch and domain can stay in maintenance during review.

### Publish and measure

1. Confirm the launch inventory and image permissions. Check both showroom addresses, phone numbers, map pins, and hours, then verify the clearance pieces and prices.
2. Approve the exact preview build. Set `MAINTENANCE_MODE=false` for the Production environment, leave `PREVIEW_NOINDEX` unset, and deploy the approved commit to Production.
3. Check the production homepage, each showroom, the new product pages, clearance, and sitemap. Confirm the public pages are indexable, then submit the sitemap in Search Console and inspect both showroom URLs.
4. In each verified Google Business Profile, use its own showroom page as the website link. For attribution, use `utm_source=google&utm_medium=organic&utm_campaign=business_profile` with `utm_content=mckenzie` or `utm_content=union_city`. Check each profile's hours and pin before saving.
5. In GA4, confirm `call_click` and `directions_click` after accepting analytics on the public site. Register event-scoped custom dimensions for `location` and `item_id` if needed for reporting. Report Google Search clicks and indexing, Business Profile interactions, and website calls and directions by showroom. Use store records to measure actual visits or sales.
