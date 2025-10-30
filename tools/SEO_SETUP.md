# Static SEO Setup for Web Crawlers

This directory contains tools to generate static HTML files with **full page content** (500-1000 words) and proper SEO meta tags for web crawlers while maintaining the React SPA experience for regular users.

## Problem

Single Page Applications (SPAs) like React apps have TWO major SEO challenges:

1. **Client-side rendering**: Meta tags are added by JavaScript after the page loads
2. **No actual content**: Crawlers see only the shell HTML without page content
3. **Result**: Poor SEO rankings, missing Open Graph images, no indexed keywords from content

### Why Meta Tags Alone Are Not Enough

Many developers think adding meta tags via server-side rendering is sufficient. **This is wrong!**

Search engines rank pages based on:
- **Actual page content** (500-2000 words of text)
- **Heading structure** (H1, H2, H3 hierarchy)
- **Keyword density** in the content (not just meta keywords tag)
- **Internal linking** between pages
- **Semantic HTML structure**

Meta tags help, but **without actual content, your pages won't rank well**.

## Solution

We generate **complete static HTML files** with:
- ✅ Full page content (500-1000 words per page)
- ✅ Proper SEO meta tags (title, description, keywords, OG, Twitter)
- ✅ Structured headings (H1, H2, H3)
- ✅ Internal navigation links
- ✅ Schema.org structured data
- ✅ Hreflang for bilingual SEO

Then use **Netlify redirects** to serve:
- **Crawlers** → Static HTML with full content and meta tags
- **Regular browsers** → Full React SPA experience (optimal UX)

### How It Works

1. **Generate static SEO files**: Script reads locale JSON files and creates complete HTML pages with actual content
2. **Copy to dist**: SEO files are placed in `dist/_seo/` after build
3. **Netlify redirects**: Configuration detects crawler User-Agents (Googlebot, Bingbot, etc.) and serves SEO files
4. **JavaScript redirect**: SEO files include a conditional script that redirects browsers to the SPA (but crawlers ignore it)
5. **NO React SPA loading**: SEO files do NOT load `/src/main.tsx` - crawlers see pure HTML only

## Files

- `generate-seo-with-content.cjs` - **PRIMARY GENERATOR** - Creates complete HTML pages with 500-1000 words of content per page (CommonJS)

- `copy-seo-files.cjs` - Copies generated SEO files to `dist/_seo/` after build (CommonJS)

## Content Generators

The `generate-seo-with-content.cjs` script includes specialized content generators for each page:

| Page | Content Words | Includes |
|------|--------------|----------|
| **Landing** (`/`) | ~1000 words | Hero, value propositions, services, social proof, process |
| **About** | ~800 words | Company info, mission, differentiators, values, team |
| **Services** | ~900 words | 5 service categories with features and ideal-for sections |
| **Products** | ~850 words | 3 products (Arti, Java Audit, Network Audit) with features/use cases |
| **Pricing** | ~700 words | Consultation info, process steps, 3 pricing models with examples |
| **Contact** | ~600 words | Contact methods, consultation benefits, FAQ |

All content is extracted from locale JSON files (`src/locales/{en,pl}/*.json`) ensuring single-source-of-truth.

## Usage

### Method 1: Full Build with SEO (Recommended for Production)

```bash
npm run build:seo
```

This runs:
1. `npm run build` - Builds the React app
2. `node tools/generate-seo-with-content.cjs` - Generates complete SEO HTML files with full content
3. `node tools/copy-seo-files.cjs` - Copies them to dist/_seo/

### Method 2: Generate SEO Files Only (For Testing)

```bash
npm run generate:seo
```

Generates SEO files in `dist-seo/` without building the app.

### Method 3: Manual Steps

```bash
# 1. Build the app
npm run build

# 2. Generate SEO files
node tools/generate-static-seo.cjs

# 3. Copy to dist
node tools/copy-seo-files.cjs

# 4. Deploy
npm run deploy
```

## Configuration

### Adding New Pages with Full Content

To add SEO support for a new page with full content (recommended):

1. **Add page data to locale files** (`src/locales/{lang}/{page}.json`):
   ```json
   {
     "seo": {
       "title": "Page Title",
       "description": "Page description for meta tags",
       "keywords": "keyword1, keyword2, keyword3",
       "ogTitle": "Title for social media",
       "ogDescription": "Description for social media"
     },
     "hero": {
       "title": "Main Page Heading",
       "subtitle": "Supporting text"
     },
     "content": {
       "section1": {
         "title": "Section Title",
         "description": "Section content with 100-200 words..."
       }
       // Add more sections as needed
     }
   }
   ```

2. **Create content generator in `generate-seo-with-content.cjs`**:
   ```javascript
   function generateNewPageContent(data) {
     const { hero, content } = data;
     
     return `
       <section>
         <h1>${escapeHtml(hero.title)}</h1>
         <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
       </section>
       
       <section>
         <h2>${escapeHtml(content.section1.title)}</h2>
         <p>${escapeHtml(content.section1.description)}</p>
       </section>
       
       <!-- Add more sections to reach 500+ words -->
     `;
   }
   ```

3. **Update `getPageContent()` function**:
   ```javascript
   function getPageContent(pagePath, locale, fullData) {
     // ... existing conditions
     
     if (pagePath.includes('/newpage')) {
       return generateNewPageContent(fullData);
     }
     
     // ... rest of function
   }
   ```

4. **Add to pages array**:
   ```javascript
   const enNewPage = require('../src/locales/en/newpage.json');
   const plNewPage = require('../src/locales/pl/newpage.json');
   
   const pages = [
     // ... existing pages
     { path: '/en/newpage', locale: 'en', seo: enNewPage.seo, data: enNewPage },
     { path: '/pl/newpage', locale: 'pl', seo: plNewPage.seo, data: plNewPage },
   ];
   ```

5. **Update `netlify.toml`** (add crawler redirects):
   ```toml
   [[redirects]]
     from = "/en/newpage"
     to = "/_seo/en/newpage.html"
     status = 200
     conditions = {User-Agent = ["bot", "crawler", "spider", "Googlebot", "Bingbot", "LinkedInBot", "facebookexternalhit", "Twitterbot"]}
   
   [[redirects]]
     from = "/pl/newpage"
     to = "/_seo/pl/newpage.html"
     status = 200
     conditions = {User-Agent = ["bot", "crawler", "spider", "Googlebot", "Bingbot", "LinkedInBot", "facebookexternalhit", "Twitterbot"]}
   ```

6. **Update `public/sitemap.xml`** (add URLs):
   ```xml
   <!-- English Page -->
   <url>
     <loc>https://artificiuminformatica.pl/en/newpage</loc>
     <lastmod>2025-10-30</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.9</priority>
     <xhtml:link rel="alternate" hreflang="en" href="https://artificiuminformatica.pl/en/newpage" />
     <xhtml:link rel="alternate" hreflang="pl" href="https://artificiuminformatica.pl/pl/newpage" />
     <xhtml:link rel="alternate" hreflang="x-default" href="https://artificiuminformatica.pl/en/newpage" />
   </url>
   
   <!-- Polish Page -->
   <url>
     <loc>https://artificiuminformatica.pl/pl/newpage</loc>
     <lastmod>2025-10-30</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.9</priority>
     <xhtml:link rel="alternate" hreflang="en" href="https://artificiuminformatica.pl/en/newpage" />
     <xhtml:link rel="alternate" hreflang="pl" href="https://artificiuminformatica.pl/pl/newpage" />
     <xhtml:link rel="alternate" hreflang="x-default" href="https://artificiuminformatica.pl/en/newpage" />
   </url>
   ```

7. **Update `public/llms.txt`** (add URLs):
   ```markdown
   ### English Pages
   - [New Page](https://artificiuminformatica.pl/en/newpage): Description
   
   ### Polish Pages
   - [Nowa Strona](https://artificiuminformatica.pl/pl/newpage): Opis
   ```

8. **Rebuild and deploy**:
   ```bash
   npm run build:seo
   npm run deploy
   ```

### Modifying SEO Content

Simply update the page data in your locale JSON files (`src/locales/{lang}/*.json`) and rebuild:

```bash
npm run build:seo
```

The generator will automatically extract the new content and regenerate all SEO files.

## Testing

### Test Crawler View (Production)

Use curl to simulate a web crawler and verify crawlers see full content:

```bash
# Test English about page
curl -A "Googlebot" https://artificiuminformatica.pl/en/about

# Test Polish services page  
curl -A "Googlebot" https://artificiuminformatica.pl/pl/services

# Test with other crawlers
curl -A "Bingbot" https://artificiuminformatica.pl/en/products
curl -A "LinkedInBot" https://artificiuminformatica.pl/en/pricing
```

**What to verify:**
- ✅ HTML includes `<meta name="keywords"` tag
- ✅ HTML includes `<meta name="description"` tag
- ✅ HTML includes full page content (500+ words)
- ✅ HTML includes `<h1>`, `<h2>`, `<h3>` headings
- ✅ HTML includes `<section>` tags with content
- ✅ HTML does NOT include `<script type="module" src="/src/main.tsx">`
- ✅ Response size is 8-12 KB (not 2-3 KB)

### Test Crawler View (Local Development)

In development, test the generated SEO files directly:

```bash
# View generated file (before deployment)
cat dist-seo/en/about.html | head -100

# Or on Windows PowerShell
Get-Content dist-seo\en\about.html | Select-Object -First 100
```

**What to check:**
- ✅ No `<script type="module" src="/src/main.tsx">` at the end
- ✅ Comment explaining why SPA is not loaded
- ✅ JavaScript redirect with crawler detection
- ✅ Full page content between `<main>` tags

### Test Browser View

Open the same URL in a browser - you should get the full React SPA experience:

1. Visit `https://artificiuminformatica.pl/en/about` in Chrome/Firefox
2. ✅ Should see React SPA (not static HTML)
3. ✅ Navigation menu should work
4. ✅ Language switcher should work
5. ✅ URL should stay `/en/about` (not redirect elsewhere)

### Test Accidental Direct Access to SEO Files

If someone accidentally accesses the internal SEO files:

1. Visit `https://artificiuminformatica.pl/_seo/en/about.html` in browser
2. ✅ Should immediately redirect to `/en/about`
3. ✅ React SPA should load normally

This is the JavaScript redirect in action (only for non-crawler User-Agents).

### Test Social Media Preview

Use these tools to test Open Graph tags:
- **Facebook**: https://developers.facebook.com/tools/debug/
- **LinkedIn**: https://www.linkedin.com/post-inspector/
- **Twitter**: https://cards-dev.twitter.com/validator

## What's Included in Each SEO File

Each generated HTML file includes:

### 1. Primary Meta Tags
- `<title>` - Page title (50-60 characters)
- `<meta name="title">` - Alternative title tag
- `<meta name="description">` - Page description (150-160 characters)
- `<meta name="keywords">` - SEO keywords (comma-separated, 5-10 keywords)

### 2. Canonical & Language
- `<link rel="canonical">` - Canonical URL (prevents duplicate content issues)
- `<link rel="alternate" hreflang="en">` - English version URL
- `<link rel="alternate" hreflang="pl">` - Polish version URL
- `<link rel="alternate" hreflang="x-default">` - Default language (English)

### 3. Open Graph (Facebook, LinkedIn)
- `og:type="website"` - Content type
- `og:url` - Page URL
- `og:title` - Social media title
- `og:description` - Social media description
- `og:image` - Preview image (1200x630px)
- `og:site_name="Artificium Informatica"`
- `og:locale` - Language locale (en_US / pl_PL)

### 4. Twitter Card
- `twitter:card="summary_large_image"` - Card type
- `twitter:title` - Twitter title
- `twitter:description` - Twitter description
- `twitter:image` - Twitter image
- `twitter:url` - Twitter URL

### 5. Structured Data
- JSON-LD with Organization schema
- Includes company name, URL, logo, social media links
- Helps Google Knowledge Graph

### 6. Full Page Content
- **500-1000 words** of actual page content
- Proper **HTML semantic structure** (`<header>`, `<main>`, `<footer>`, `<section>`)
- **Heading hierarchy**: H1 (page title), H2 (section titles), H3 (subsection titles)
- **Internal navigation links** to other pages
- **Structured lists** (`<ul>`, `<ol>`) for features and benefits
- **Emphasis tags** (`<strong>`, `<em>`) for important keywords
- **Footer** with copyright and social links

### 7. Critical Safety Mechanisms
- **Conditional JavaScript redirect** (only fires for non-crawlers)
- **NO React SPA loading** (`/src/main.tsx` is NOT included)
- **Noscript fallback** with meta refresh (for JS-disabled browsers)
- **Inline CSS** for basic styling (so crawlers see styled content)
- **Explanatory comments** for developers

## Architecture

```
User Request (/en/about) → Netlify Edge
                              ↓
                 Check User-Agent header
                              ↓
              ┌───────────────┴────────────────┐
              ↓                                ↓
      Is Bot/Crawler?                    Is Browser?
  (Googlebot, Bingbot, etc.)         (Chrome, Firefox, etc.)
              ↓                                ↓
    Serve /_seo/en/about.html          Serve /index.html
    (Static HTML with content)         (React SPA shell)
              ↓                                ↓
    ✅ No React SPA loaded            ✅ React Router renders
    ✅ Pure HTML content visible         About page component
    ✅ 8-12 KB file size                 ✅ Full SPA experience
    ✅ 500-1000 words indexed            ✅ Dynamic interactions
```

### Why This Works

1. **Crawlers** get pre-rendered HTML with:
   - All meta tags visible in initial response
   - **Full page content** (500-1000 words)
   - Proper heading structure (H1, H2, H3)
   - **NO React SPA loading** - pure static HTML only
   
2. **Browsers** get React SPA with:
   - Optimal user experience
   - Client-side navigation
   - Dynamic interactions
   - State management

3. **Safety mechanisms**:
   - Conditional JavaScript redirect (only for non-crawlers)
   - Noscript fallback for JS-disabled browsers
   - Canonical URLs prevent duplicate content issues

4. **Performance**:
   - Static HTML files are 8-12 KB (fast for crawlers)
   - React SPA loads only for users (not crawlers)
   - No SSR complexity or server overhead

5. **Maintainability**:
   - SEO content lives in locale files (single source of truth)
   - Automated generation from existing translations
   - Easy to add new pages or update content

## Critical: Why We Don't Load the React SPA for Crawlers

**IMPORTANT**: The SEO HTML files do **NOT** include this line:
```html
<!-- ❌ WRONG - This defeats SEO! -->
<script type="module" src="/src/main.tsx"></script>
```

**Why?**
If we load the React SPA in SEO files, it would:
1. ❌ Take over the page with React Router
2. ❌ Replace static HTML content with client-rendered content
3. ❌ Make crawlers wait for JavaScript execution
4. ❌ Potentially show different content than static HTML
5. ❌ **Completely defeat the purpose of static SEO files!**

Instead, we use:
```html
<!-- ✅ CORRECT - Redirect only, no SPA loading -->
<script>
  if (!/bot|crawler|spider/i.test(navigator.userAgent)) {
    window.location.href = '/en/about'; // Redirect to SPA route
  }
</script>
<!-- NO React SPA loaded! -->
```

This ensures:
- ✅ Crawlers see pure HTML content
- ✅ Browsers get redirected to React SPA
- ✅ No interference between static and dynamic versions

## Deployment

When deploying to Netlify:

```bash
# Build with SEO support
npm run build:seo

# Deploy
npm run deploy
```

Or use Netlify's automatic deployments - just make sure to update the build command in `netlify.toml`:

```toml
[build]
  command = "npm run build:seo"
```

## Benefits

✅ **Full SEO support**: All meta tags visible to crawlers  
✅ **Keywords meta tag**: Now properly included for each page  
✅ **Social media**: Proper Open Graph and Twitter Card tags  
✅ **Multilingual**: Proper hreflang tags for language variants  
✅ **No performance impact**: Static files are tiny  
✅ **Maintainable**: Content in locale JSON files  
✅ **SPA experience**: Regular users get full React app  

## Troubleshooting

### SEO files not generated

```bash
# Check if locale files exist
ls src/locales/en/
ls src/locales/pl/

# Generate manually
node tools/generate-static-seo.cjs
```

### SEO files not in dist

```bash
# Check if dist-seo exists
ls dist-seo/

# Copy manually
node tools/copy-seo-files.cjs
```

### Crawlers not seeing SEO files

1. Check Netlify redirects configuration in `netlify.toml`
2. Test with curl: `curl -A "Googlebot" https://your-site.com/en/about`
3. Check Netlify deploy logs for any redirect issues

### Meta tags still missing

1. Verify the locale JSON has `seo.keywords` field
2. Check the generated HTML in `dist/_seo/`
3. Use browser DevTools to view page source (not inspect)

## Future Enhancements

- [ ] Automate SEO file generation in CI/CD
- [ ] Add more structured data types (Article, BreadcrumbList, etc.)
- [ ] Generate sitemap.xml from locale data
- [ ] Add meta tags for additional social platforms
- [ ] Consider using Netlify Edge Functions for dynamic meta tag injection
