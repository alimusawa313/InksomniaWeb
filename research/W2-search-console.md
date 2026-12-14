# W2: Google Search Console checklist

Search Console can't be set up from the repo. This is the short list for the owner, in order.

## 1. Add the property

1. Open <https://search.google.com/search-console> and choose **Add property**.
2. Pick **Domain** and enter `macon.id` if you want every subdomain covered, or **URL prefix** and enter `https://inksomnia.macon.id/` if you only want this site.

## 2. Verify it (either way works)

- **DNS TXT record** (the only way for a Domain property). Search Console shows a value like `google-site-verification=...`. Add it as a TXT record on the domain's DNS, wait a few minutes, press **Verify**. Leave the record in place.
- **HTML file** (URL prefix only). Download the file Search Console gives you (named `google....html`), put it in the repo root next to `index.html`, push to `main`, wait for GitHub Pages, open it in a browser to check it loads, then press **Verify**. Leave the file in place. `.nojekyll` is already there, so it is served as is.

Do this after the DNS for `inksomnia.macon.id` points at GitHub Pages and HTTPS is on.

## 3. Submit the sitemap

**Sitemaps**, then enter `sitemap.xml` and press **Submit**. It lists 15 pages: `/`, `/pricing/`, `/faq/`, `/about/`, `/wind-down/`, the three `-alternative` pages, `/questions/` and the six question pages. `robots.txt` already points at it. Status should read **Success** with 15 discovered pages.

## 4. Ask Google to index the pages

In the **URL inspection** bar, paste each of the 15 addresses and press **Request indexing** (Google limits how many you can request a day, so do the home page, `/questions/` and the question pages first). The app's other pages are not in this repo, so there is nothing else to submit.

## 5. Check the rich results

- Paste `https://inksomnia.macon.id/faq/` into the [Rich Results Test](https://search.google.com/test/rich-results). It should find one FAQPage. (Google shows FAQ rich results only for a few well-known sites now, so don't expect them in the results. The markup still helps other search tools and AI answers.)
- Do the same for `/pricing/` (SoftwareApplication) and any subpage (BreadcrumbList).
- Preview images: paste a page into any link-preview tool and check each page shows its own `og-<page>.png`.

## 6. App Store campaign links

Every App Store link carries `ct=web-<page>` (`web-home`, `web-pricing`, `web-faq`, `web-about`, `web-wind-down`). To make App Store Connect count them, add the provider token to each link as `pt=<your token>` (App Store Connect, then Analytics, then Campaigns, "Generate link" shows it). Search the repo for `TODO(owner)` to find the comments that mark this.

## 7. Question filter, for later

Once there are a few weeks of data, open **Performance**, then **Search results**, then **New** filter, then **Query**, then **Custom (regex)**, choose **Matches regex**, and paste:

```
^(how|what|why|which|can|is|does|should|best)\s
```

That shows only searches phrased as questions (how does..., what is..., best ...). Compare it to the FAQ's questions to see which answers to write next, and which "best apps" style searches people use.
