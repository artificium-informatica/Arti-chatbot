/**
 * Enhanced Static SEO HTML Generator with Full Content Pre-rendering
 * 
 * Generates static HTML files with:
 * 1. Proper SEO meta tags
 * 2. FULL page content visible to crawlers (critical for SEO!)
 * 3. Structured HTML from locale translations
 * 
 * This ensures search engines can:
 * - Index actual page content (not just meta tags)
 * - Understand page topics and relevance
 * - Rank pages properly based on content quality
 * 
 * Usage: node tools/generate-seo-with-content.cjs
 */

const fs = require('fs');
const path = require('path');

// Import locale data
const enAbout = require('../src/locales/en/about.json');
const plAbout = require('../src/locales/pl/about.json');
const enServices = require('../src/locales/en/services.json');
const plServices = require('../src/locales/pl/services.json');
const enProducts = require('../src/locales/en/products.json');
const plProducts = require('../src/locales/pl/products.json');
const enPricing = require('../src/locales/en/pricing.json');
const plPricing = require('../src/locales/pl/pricing.json');
const enContact = require('../src/locales/en/contact.json');
const plContact = require('../src/locales/pl/contact.json');
const enLanding = require('../src/locales/en/landing.json');
const plLanding = require('../src/locales/pl/landing.json');

const baseUrl = 'https://artificiuminformatica.pl';
const siteName = 'Artificium Informatica';
const defaultImage = '/og_image.jpg';

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Generate content HTML for Landing page
 */
function generateLandingContent(data) {
  const { hero, value, services, socialProof, about, process, finalCta } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.headline)}</h1>
      <p class="subtitle">${escapeHtml(hero.subheadline)}</p>
      <p>
        <a href="/en/contact">${escapeHtml(hero.ctaPrimary)}</a>
      </p>
    </section>

    <section>
      <h2>${escapeHtml(value.sectionTitle)}</h2>
      <div>
        <h3>${value.card1.icon} ${escapeHtml(value.card1.title)}</h3>
        <p>${escapeHtml(value.card1.description)}</p>
      </div>
      <div>
        <h3>${value.card2.icon} ${escapeHtml(value.card2.title)}</h3>
        <p>${escapeHtml(value.card2.description)}</p>
      </div>
      <div>
        <h3>${value.card3.icon} ${escapeHtml(value.card3.title)}</h3>
        <p>${escapeHtml(value.card3.description)}</p>
      </div>
      <div>
        <h3>${value.card4.icon} ${escapeHtml(value.card4.title)}</h3>
        <p>${escapeHtml(value.card4.description)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(services.sectionTitle)}</h2>
      <div>
        <h3>${services.service1.icon} ${escapeHtml(services.service1.title)}</h3>
        <p>${escapeHtml(services.service1.description)}</p>
        <p><em>${escapeHtml(services.service1.idealFor)}</em></p>
      </div>
      <div>
        <h3>${services.service2.icon} ${escapeHtml(services.service2.title)}</h3>
        <p>${escapeHtml(services.service2.description)}</p>
        <p><em>${escapeHtml(services.service2.idealFor)}</em></p>
      </div>
      <div>
        <h3>${services.service3.icon} ${escapeHtml(services.service3.title)}</h3>
        <p>${escapeHtml(services.service3.description)}</p>
        <p><em>${escapeHtml(services.service3.idealFor)}</em></p>
      </div>
      <div>
        <h3>${services.service4.icon} ${escapeHtml(services.service4.title)}</h3>
        <p>${escapeHtml(services.service4.description)}</p>
        <p><em>${escapeHtml(services.service4.idealFor)}</em></p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(socialProof.sectionTitle)}</h2>
      <div>
        <p><strong>${escapeHtml(socialProof.case1.metric)}</strong></p>
        <h3>${escapeHtml(socialProof.case1.title)}</h3>
        <p>${escapeHtml(socialProof.case1.description)}</p>
        <p><em>${escapeHtml(socialProof.case1.industry)}</em></p>
      </div>
      <div>
        <p><strong>${escapeHtml(socialProof.case2.metric)}</strong></p>
        <h3>${escapeHtml(socialProof.case2.title)}</h3>
        <p>${escapeHtml(socialProof.case2.description)}</p>
        <p><em>${escapeHtml(socialProof.case2.industry)}</em></p>
      </div>
      <blockquote>
        <p>${escapeHtml(socialProof.testimonial.quote)}</p>
        <cite>${escapeHtml(socialProof.testimonial.author)}</cite>
      </blockquote>
    </section>

    <section>
      <h2>${escapeHtml(about.sectionTitle)}</h2>
      <p>${escapeHtml(about.paragraph1)}</p>
      <p>${escapeHtml(about.paragraph2)}</p>
      <p><em>${escapeHtml(about.founderCaption)}</em></p>
    </section>

    <section>
      <h2>${escapeHtml(process.sectionTitle)}</h2>
      <div>
        <h3>${process.step1.icon} ${escapeHtml(process.step1.number)}. ${escapeHtml(process.step1.title)}</h3>
        <p>${escapeHtml(process.step1.description)}</p>
      </div>
      <div>
        <h3>${process.step2.icon} ${escapeHtml(process.step2.number)}. ${escapeHtml(process.step2.title)}</h3>
        <p>${escapeHtml(process.step2.description)}</p>
      </div>
      <div>
        <h3>${process.step3.icon} ${escapeHtml(process.step3.number)}. ${escapeHtml(process.step3.title)}</h3>
        <p>${escapeHtml(process.step3.description)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(finalCta.title)}</h2>
      <p>${escapeHtml(finalCta.description)}</p>
      <p>
        <a href="/en/contact">${escapeHtml(finalCta.buttonPrimary)}</a>
      </p>
      <p>
        ${escapeHtml(finalCta.linksText)} 
        <a href="/en/products">${escapeHtml(finalCta.products)}</a> | 
        <a href="/en/services">${escapeHtml(finalCta.services)}</a> | 
        <a href="/en/pricing">${escapeHtml(finalCta.pricing)}</a> | 
        <a href="/en/contact">${escapeHtml(finalCta.contact)}</a>
        ${escapeHtml(finalCta.pages)}
      </p>
    </section>
  `;
}

/**
 * Generate content HTML for About page
 */
function generateAboutContent(data) {
  const { hero, intro, mission, different, whyChoose, track, industries } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.title)}</h1>
      <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
    </section>

    <section>
      <h2>${escapeHtml(hero.subtitle)}</h2>
      <p>${escapeHtml(intro.paragraph1Part1)} <strong>${escapeHtml(intro.paragraph1Part2)}</strong> ${escapeHtml(intro.paragraph1Part3)}</p>
      <p>${escapeHtml(intro.paragraph2)}</p>
    </section>

    <section>
      <p><strong>${escapeHtml(mission.label)}</strong> ${escapeHtml(mission.text)}</p>
    </section>

    <section>
      <h2>${escapeHtml(different.title)}</h2>
      <div>
        <h3>${escapeHtml(different.aiFirst.title)}</h3>
        <p>${escapeHtml(different.aiFirst.intro)}</p>
        <ul>
          <li><strong>${escapeHtml(different.aiFirst.item1)}</strong> ${escapeHtml(different.aiFirst.item1Detail)}</li>
          <li><strong>${escapeHtml(different.aiFirst.item2)}</strong> ${escapeHtml(different.aiFirst.item2Detail)}</li>
          <li><strong>${escapeHtml(different.aiFirst.item3)}</strong> ${escapeHtml(different.aiFirst.item3Detail)}</li>
          <li><strong>${escapeHtml(different.aiFirst.item4)}</strong> ${escapeHtml(different.aiFirst.item4Detail)}</li>
          <li><strong>${escapeHtml(different.aiFirst.item5)}</strong> ${escapeHtml(different.aiFirst.item5Detail)}</li>
        </ul>
      </div>
      <div>
        <h3>${escapeHtml(different.businessFocused.title)}</h3>
        <p>${escapeHtml(different.businessFocused.intro)}</p>
        <ul>
          <li><strong>${escapeHtml(different.businessFocused.item1)}</strong> ${escapeHtml(different.businessFocused.item1Detail)}</li>
          <li><strong>${escapeHtml(different.businessFocused.item2)}</strong> ${escapeHtml(different.businessFocused.item2Detail)}</li>
          <li><strong>${escapeHtml(different.businessFocused.item3)}</strong> ${escapeHtml(different.businessFocused.item3Detail)}</li>
          <li><strong>${escapeHtml(different.businessFocused.item4)}</strong> ${escapeHtml(different.businessFocused.item4Detail)}</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(whyChoose.title)}</h2>
      <div>
        <h3>${escapeHtml(whyChoose.uniqueValue.title)}</h3>
        <ul>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item1Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item1)}</li>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item2Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item2)}</li>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item3Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item3)}</li>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item4Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item4)}</li>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item5Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item5)}</li>
          <li><strong>${escapeHtml(whyChoose.uniqueValue.item6Label)}</strong> ${escapeHtml(whyChoose.uniqueValue.item6)}</li>
        </ul>
      </div>
      <div>
        <h3>${escapeHtml(whyChoose.competitive.title)}</h3>
        <ul>
          <li><strong>${escapeHtml(whyChoose.competitive.item1Label)}</strong> ${escapeHtml(whyChoose.competitive.item1)}</li>
          <li><strong>${escapeHtml(whyChoose.competitive.item2Label)}</strong> ${escapeHtml(whyChoose.competitive.item2)}</li>
          <li><strong>${escapeHtml(whyChoose.competitive.item3Label)}</strong> ${escapeHtml(whyChoose.competitive.item3)}</li>
          <li><strong>${escapeHtml(whyChoose.competitive.item4Label)}</strong> ${escapeHtml(whyChoose.competitive.item4)}</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(track.title)}</h2>
      <div>
        <div><strong>${escapeHtml(track.experience.number)}</strong> ${escapeHtml(track.experience.label)}</div>
        <div><strong>${escapeHtml(track.delivery.number)}</strong> ${escapeHtml(track.delivery.label)}</div>
        <div><strong>${escapeHtml(track.savings.number)}</strong> ${escapeHtml(track.savings.label)}</div>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(industries.title)}</h2>
      <div>
        <h3>${escapeHtml(industries.it.title)}</h3>
        <p>${escapeHtml(industries.it.description)}</p>
      </div>
      <div>
        <h3>${escapeHtml(industries.publishing.title)}</h3>
        <p>${escapeHtml(industries.publishing.description)}</p>
      </div>
      <div>
        <h3>${escapeHtml(industries.insurance.title)}</h3>
        <p>${escapeHtml(industries.insurance.description)}</p>
      </div>
      <p><strong>${escapeHtml(industries.readyExpandLabel)}</strong> ${escapeHtml(industries.readyExpand)}</p>
    </section>
  `;
}

/**
 * Generate content HTML for Services page
 */
function generateServicesContent(data) {
  const { hero, aiSolutions, expertise, partnership, cta } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.title)}</h1>
      <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
      <p>${escapeHtml(hero.intro)}</p>
    </section>

    <section>
      <h2>${escapeHtml(aiSolutions.title)}</h2>
      
      <div>
        <h3>${escapeHtml(aiSolutions.customAI.title)}</h3>
        <p>${escapeHtml(aiSolutions.customAI.description)}</p>
        <ul>
          ${aiSolutions.customAI.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>

      <div>
        <h3>${escapeHtml(aiSolutions.saas.title)}</h3>
        <p>${escapeHtml(aiSolutions.saas.description)}</p>
        <ul>
          ${aiSolutions.saas.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>

      <div>
        <h3>${escapeHtml(aiSolutions.enterprise.title)}</h3>
        <p>${escapeHtml(aiSolutions.enterprise.description)}</p>
        <ul>
          ${aiSolutions.enterprise.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>

      <div>
        <h3>${escapeHtml(aiSolutions.dataAnalytics.title)}</h3>
        <p>${escapeHtml(aiSolutions.dataAnalytics.description)}</p>
        <ul>
          ${aiSolutions.dataAnalytics.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(expertise.title)}</h2>
      
      <div>
        <h3>${escapeHtml(expertise.cloud.title)}</h3>
        <p>${escapeHtml(expertise.cloud.description)}</p>
        <ul>
          ${expertise.cloud.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>

      <div>
        <h3>${escapeHtml(expertise.itAuditing.title)}</h3>
        <p>${escapeHtml(expertise.itAuditing.description)}</p>
        <ul>
          ${expertise.itAuditing.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>

      <div>
        <h3>${escapeHtml(expertise.fullStack.title)}</h3>
        <p>${escapeHtml(expertise.fullStack.description)}</p>
        <ul>
          ${expertise.fullStack.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(partnership.title)}</h2>
      <p>${escapeHtml(partnership.description)}</p>
      
      <div>
        <h3>${escapeHtml(partnership.projectBased.title)}</h3>
        <p>${escapeHtml(partnership.projectBased.description)}</p>
      </div>

      <div>
        <h3>${escapeHtml(partnership.ongoing.title)}</h3>
        <p>${escapeHtml(partnership.ongoing.description)}</p>
      </div>

      <div>
        <h3>${escapeHtml(partnership.consulting.title)}</h3>
        <p>${escapeHtml(partnership.consulting.description)}</p>
      </div>

      <div>
        <h3>${escapeHtml(partnership.coInnovation.title)}</h3>
        <p>${escapeHtml(partnership.coInnovation.description)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(cta.title)}</h2>
      <p><a href="/en/contact">${escapeHtml(cta.link)}</a> ${escapeHtml(cta.text)}</p>
    </section>
  `;
}

/**
 * Generate content HTML for Products page
 */
function generateProductsContent(data) {
  const { hero, arti, javaAudit, networkAudit, cta } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.title)}</h1>
      <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
      <p>${escapeHtml(hero.intro)}</p>
    </section>

    <section>
      <h2>${escapeHtml(arti.title)}</h2>
      ${arti.badge ? `<span class="badge">${escapeHtml(arti.badge)}</span>` : ''}
      <p class="tagline">${escapeHtml(arti.tagline)}</p>
      
      <h3>${escapeHtml(arti.featuresTitle)}</h3>
      <ul>
        ${arti.features.map(f => `<li><strong>${escapeHtml(f.label)}</strong> ${escapeHtml(f.description)}</li>`).join('\n        ')}
      </ul>
      
      <h3>${escapeHtml(arti.perfectForTitle)}</h3>
      <ul>
        ${arti.perfectFor.map(p => `<li>${escapeHtml(p)}</li>`).join('\n        ')}
      </ul>
      
      <p><strong>${escapeHtml(arti.techTitle)}:</strong> ${escapeHtml(arti.tech)}</p>
    </section>

    <section>
      <h2>${escapeHtml(javaAudit.title)}</h2>
      ${javaAudit.badge ? `<span class="badge">${escapeHtml(javaAudit.badge)}</span>` : ''}
      <p class="tagline">${escapeHtml(javaAudit.tagline)}</p>
      
      <h3>${escapeHtml(javaAudit.featuresTitle)}</h3>
      <ul>
        ${javaAudit.features.map(f => `<li><strong>${escapeHtml(f.label)}</strong> ${escapeHtml(f.description)}</li>`).join('\n        ')}
      </ul>
      
      <h3>${escapeHtml(javaAudit.benefitsTitle)}</h3>
      <ul>
        ${javaAudit.benefits.map(b => `<li>${escapeHtml(b)}</li>`).join('\n        ')}
      </ul>
      
      <p><strong>${escapeHtml(javaAudit.savingsTitle)}:</strong> ${escapeHtml(javaAudit.savings)}</p>
    </section>

    <section>
      <h2>${escapeHtml(networkAudit.title)}</h2>
      ${networkAudit.badge ? `<span class="badge">${escapeHtml(networkAudit.badge)}</span>` : ''}
      <p class="tagline">${escapeHtml(networkAudit.tagline)}</p>
      
      <h3>${escapeHtml(networkAudit.featuresTitle)}</h3>
      <ul>
        ${networkAudit.features.map(f => `<li><strong>${escapeHtml(f.label)}</strong> ${escapeHtml(f.description)}</li>`).join('\n        ')}
      </ul>
      
      <h3>${escapeHtml(networkAudit.perfectForTitle)}</h3>
      <ul>
        ${networkAudit.perfectFor.map(p => `<li>${escapeHtml(p)}</li>`).join('\n        ')}
      </ul>
      
      <p><strong>${escapeHtml(networkAudit.timeSavingsTitle)}:</strong> ${escapeHtml(networkAudit.timeSavings)}</p>
    </section>

    <section>
      <h2>${escapeHtml(cta.title)}</h2>
      <p><a href="/en/contact">${escapeHtml(cta.link)}</a> ${escapeHtml(cta.text)}</p>
    </section>
  `;
}

/**
 * Generate content HTML for Pricing page
 */
function generatePricingContent(data) {
  const { hero, consultation, development, warranty, value, cta } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.title)}</h1>
      <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
      <p>${escapeHtml(hero.intro)}</p>
    </section>

    <section>
      <h2>${escapeHtml(consultation.title)}</h2>
      <p>${escapeHtml(consultation.description)}</p>
      
      <div>
        <h3>${escapeHtml(consultation.free.title)}</h3>
        <p><strong>${escapeHtml(consultation.free.price)}</strong></p>
        <ul>
          ${consultation.free.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
        <p><em>${escapeHtml(consultation.free.note)}</em></p>
      </div>

      <div>
        <h3>${escapeHtml(consultation.technical.title)}</h3>
        <p><strong>${escapeHtml(consultation.technical.price)}</strong></p>
        <ul>
          ${consultation.technical.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
        <p><em>${escapeHtml(consultation.technical.note)}</em></p>
      </div>

      <div>
        <h3>${escapeHtml(consultation.solution.title)}</h3>
        <p><strong>${escapeHtml(consultation.solution.price)}</strong></p>
        <ul>
          ${consultation.solution.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
        <p><em>${escapeHtml(consultation.solution.note)}</em></p>
      </div>

      <div>
        <h3>${escapeHtml(consultation.poc.title)}</h3>
        <p><strong>${escapeHtml(consultation.poc.price)}</strong></p>
        <ul>
          ${consultation.poc.features.map(f => `<li>${escapeHtml(f)}</li>`).join('\n          ')}
        </ul>
        <p><em>${escapeHtml(consultation.poc.note)}</em></p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(development.title)}</h2>
      <p>${escapeHtml(development.description)}</p>
      
      <div>
        <h3>${development.fixedPrice.icon} ${escapeHtml(development.fixedPrice.title)}</h3>
        <p>${escapeHtml(development.fixedPrice.description)}</p>
        <p><strong>${escapeHtml(development.fixedPrice.benefitsTitle)}</strong></p>
        <ul>
          ${development.fixedPrice.benefits.map(b => `<li>${escapeHtml(b)}</li>`).join('\n          ')}
        </ul>
        <p><strong>${escapeHtml(development.fixedPrice.bestForTitle)}</strong> ${escapeHtml(development.fixedPrice.bestFor)}</p>
      </div>

      <div>
        <h3>${development.timeAndMaterials.icon} ${escapeHtml(development.timeAndMaterials.title)}</h3>
        <p>${escapeHtml(development.timeAndMaterials.description)}</p>
        <p><strong>${escapeHtml(development.timeAndMaterials.benefitsTitle)}</strong></p>
        <ul>
          ${development.timeAndMaterials.benefits.map(b => `<li>${escapeHtml(b)}</li>`).join('\n          ')}
        </ul>
        <p><strong>${escapeHtml(development.timeAndMaterials.bestForTitle)}</strong> ${escapeHtml(development.timeAndMaterials.bestFor)}</p>
      </div>

      <div>
        <h3>${development.retainer.icon} ${escapeHtml(development.retainer.title)}</h3>
        ${development.retainer.badge ? `<span class="badge">${escapeHtml(development.retainer.badge)}</span>` : ''}
        <p>${escapeHtml(development.retainer.description)}</p>
        <p><strong>${escapeHtml(development.retainer.benefitsTitle)}</strong></p>
        <ul>
          ${development.retainer.benefits.map(b => `<li>${escapeHtml(b)}</li>`).join('\n          ')}
        </ul>
        <p><strong>${escapeHtml(development.retainer.bestForTitle)}</strong> ${escapeHtml(development.retainer.bestFor)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(warranty.title)}</h2>
      <div>
        <div><h3>${warranty.item1.icon} ${escapeHtml(warranty.item1.title)}</h3><p>${escapeHtml(warranty.item1.description)}</p></div>
        <div><h3>${warranty.item2.icon} ${escapeHtml(warranty.item2.title)}</h3><p>${escapeHtml(warranty.item2.description)}</p></div>
        <div><h3>${warranty.item3.icon} ${escapeHtml(warranty.item3.title)}</h3><p>${escapeHtml(warranty.item3.description)}</p></div>
        <div><h3>${warranty.item4.icon} ${escapeHtml(warranty.item4.title)}</h3><p>${escapeHtml(warranty.item4.description)}</p></div>
        <div><h3>${warranty.item5.icon} ${escapeHtml(warranty.item5.title)}</h3><p>${escapeHtml(warranty.item5.description)}</p></div>
        <div><h3>${warranty.item6.icon} ${escapeHtml(warranty.item6.title)}</h3><p>${escapeHtml(warranty.item6.description)}</p></div>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(value.title)}</h2>
      <div>
        <h3>${escapeHtml(value.item1.title)}</h3>
        <p>${escapeHtml(value.item1.description)}</p>
      </div>
      <div>
        <h3>${escapeHtml(value.item2.title)}</h3>
        <p>${escapeHtml(value.item2.description)}</p>
      </div>
      <div>
        <h3>${escapeHtml(value.item3.title)}</h3>
        <p>${escapeHtml(value.item3.description)}</p>
      </div>
      <div>
        <h3>${escapeHtml(value.item4.title)}</h3>
        <p>${escapeHtml(value.item4.description)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(cta.title)}</h2>
      <p>${escapeHtml(cta.paragraph1)}</p>
      <p>${escapeHtml(cta.paragraph2)}</p>
      <p><a href="/en/contact">Get in touch</a></p>
    </section>
  `;
}

/**
 * Generate content HTML for Contact page
 */
function generateContactContent(data) {
  const { hero, intro, cta, contactInfo, faq } = data;
  
  return `
    <section>
      <h1>${escapeHtml(hero.title)}</h1>
      <p class="subtitle">${escapeHtml(hero.subtitle)}</p>
    </section>

    <section>
      <p>${escapeHtml(intro.paragraph1)}</p>
      <p>${escapeHtml(intro.paragraph2)}</p>
    </section>

    <section>
      <div>
        <h2>${cta.email.icon} ${escapeHtml(cta.email.title)}</h2>
        <p><a href="mailto:${cta.email.value}">${escapeHtml(cta.email.value)}</a></p>
        <p>${escapeHtml(cta.email.note)}</p>
      </div>
      <div>
        <h2>${cta.booking.icon} ${escapeHtml(cta.booking.title)}</h2>
        <p>${escapeHtml(cta.booking.link)}</p>
        <p>${escapeHtml(cta.booking.note)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(contactInfo.title)}</h2>
      <div>
        <h3>${contactInfo.email.icon} ${escapeHtml(contactInfo.email.title)}</h3>
        <p><a href="mailto:${contactInfo.email.value}">${escapeHtml(contactInfo.email.value)}</a></p>
        <p>${escapeHtml(contactInfo.email.note)}</p>
      </div>
      <div>
        <h3>${contactInfo.linkedin.icon} ${escapeHtml(contactInfo.linkedin.title)}</h3>
        <p><a href="${contactInfo.linkedin.link}">${escapeHtml(contactInfo.linkedin.value)}</a></p>
        <p>${escapeHtml(contactInfo.linkedin.note)}</p>
      </div>
      <div>
        <h3>${contactInfo.github.icon} ${escapeHtml(contactInfo.github.title)}</h3>
        <p><a href="${contactInfo.github.link}">${escapeHtml(contactInfo.github.value)}</a></p>
        <p>${escapeHtml(contactInfo.github.note)}</p>
      </div>
      <div>
        <h3>${contactInfo.location.icon} ${escapeHtml(contactInfo.location.title)}</h3>
        <p>${escapeHtml(contactInfo.location.value)}</p>
        <p>${escapeHtml(contactInfo.location.note)}</p>
      </div>
    </section>

    <section>
      <h2>${escapeHtml(faq.title)}</h2>
      <div>
        <h3>${escapeHtml(faq.q1.question)}</h3>
        <p>${escapeHtml(faq.q1.answer)}</p>
      </div>
      <div>
        <h3>${escapeHtml(faq.q2.question)}</h3>
        <p>${escapeHtml(faq.q2.answer)}</p>
      </div>
      <div>
        <h3>${escapeHtml(faq.q3.question)}</h3>
        <p>${escapeHtml(faq.q3.answer)}</p>
      </div>
      <div>
        <h3>${escapeHtml(faq.q4.question)}</h3>
        <p>${escapeHtml(faq.q4.answer)}</p>
      </div>
      <div>
        <h3>${escapeHtml(faq.q5.question)}</h3>
        <p>${escapeHtml(faq.q5.answer)}</p>
      </div>
    </section>

    <section>
      <h2>Get Started Today</h2>
      <p><a href="mailto:${contactInfo.email.value}">Email us</a> or <a href="/en/pricing">view our pricing</a></p>
    </section>
  `;
}

/**
 * Generate generic content from any page data
 * This is a fallback for pages we haven't specifically implemented
 */
function generateGenericContent(data, seo) {
  let html = `<h1>${escapeHtml(seo.title)}</h1>\n`;
  html += `<p>${escapeHtml(seo.description)}</p>\n`;
  
  // Try to extract and display common sections
  if (data.hero) {
    html += `<section><h2>${escapeHtml(data.hero.title)}</h2>`;
    if (data.hero.subtitle) html += `<p>${escapeHtml(data.hero.subtitle)}</p>`;
    html += `</section>\n`;
  }
  
  return html;
}

/**
 * Get content HTML for a specific page
 */
function getPageContent(pagePath, locale, fullData) {
  const seo = fullData.seo;
  
  // Generate specific content based on page type
  if (pagePath.endsWith('/') || pagePath.includes('/index')) {
    // Landing/home page
    return generateLandingContent(fullData);
  }
  
  if (pagePath.includes('/about')) {
    return generateAboutContent(fullData);
  }
  
  if (pagePath.includes('/services')) {
    return generateServicesContent(fullData);
  }
  
  if (pagePath.includes('/products')) {
    return generateProductsContent(fullData);
  }
  
  if (pagePath.includes('/pricing')) {
    return generatePricingContent(fullData);
  }
  
  if (pagePath.includes('/contact')) {
    return generateContactContent(fullData);
  }
  
  // For other pages, use generic content (you can expand this)
  return generateGenericContent(fullData, seo);
}

function generateHTML(config, fullData) {
  const { path: pagePath, locale, seo } = config;
  const canonicalUrl = `${baseUrl}${pagePath}`;
  const localeCode = locale === 'pl' ? 'pl_PL' : 'en_US';
  const alternateLang = locale === 'pl' ? 'en' : 'pl';
  const alternatePath = pagePath.replace(`/${locale}/`, `/${alternateLang}/`);
  
  // Escape HTML entities in SEO content
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const keywords = escapeHtml(seo.keywords);
  const ogTitle = escapeHtml(seo.ogTitle);
  const ogDescription = escapeHtml(seo.ogDescription);
  
  // Get full page content
  const pageContent = getPageContent(pagePath, locale, fullData);
  
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, minimum-scale=1.0" />
  
  <!-- Primary Meta Tags -->
  <title>${title}</title>
  <meta name="title" content="${title}" />
  <meta name="description" content="${description}" />
  <meta name="keywords" content="${keywords}" />
  
  <!-- Canonical URL -->
  <link rel="canonical" href="${canonicalUrl}" />
  
  <!-- Alternate Language Links -->
  <link rel="alternate" hreflang="${locale}" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="${alternateLang}" href="${baseUrl}${alternatePath}" />
  <link rel="alternate" hreflang="x-default" href="${baseUrl}/en/" />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:description" content="${ogDescription}" />
  <meta property="og:image" content="${baseUrl}${defaultImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="${siteName}" />
  <meta property="og:locale" content="${localeCode}" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonicalUrl}" />
  <meta name="twitter:title" content="${ogTitle}" />
  <meta name="twitter:description" content="${ogDescription}" />
  <meta name="twitter:image" content="${baseUrl}${defaultImage}" />
  
  <!-- Optimized font loading - non-blocking -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link 
    rel="preload" 
    as="style"
    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
    onload="this.onload=null;this.rel='stylesheet'"
  >
  <noscript>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  </noscript>
  
  <!-- Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "${siteName}",
    "url": "${baseUrl}",
    "logo": "${baseUrl}/logo.png",
    "sameAs": [
      "https://www.linkedin.com/company/artificium-informatica",
      "https://github.com/krzysztofkucmierz"
    ]
  }
  </script>
  
  <!-- Basic inline styles for crawler-visible content -->
  <style>
    body { font-family: 'Inter', sans-serif; line-height: 1.6; max-width: 1200px; margin: 0 auto; padding: 20px; }
    .site-title { font-size: 1.8em; font-weight: 700; margin-bottom: 0.5em; }
    h1 { font-size: 2.5em; margin-bottom: 0.5em; }
    h2 { font-size: 2em; margin-top: 1.5em; margin-bottom: 0.5em; }
    h3 { font-size: 1.5em; margin-top: 1em; margin-bottom: 0.5em; }
    section { margin-bottom: 3em; }
    .subtitle { font-size: 1.2em; color: #666; }
    a { color: #0066cc; text-decoration: none; }
  </style>
  
  <!-- Redirect to SPA (for JavaScript-enabled browsers) -->
  <script>
    // Only redirect if JavaScript is enabled and not a crawler
    if (!/bot|crawler|spider|crawling|googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|linkedinbot|twitterbot|whatsapp/i.test(navigator.userAgent)) {
      window.location.href = '${pagePath}';
    }
  </script>
  
  <!-- No-script fallback meta refresh for non-crawler browsers without JS -->
  <noscript>
    <meta http-equiv="refresh" content="0;url=${pagePath}" />
  </noscript>
</head>
<body>
  <div id="root">
    <!-- FULL PAGE CONTENT FOR CRAWLERS -->
    <!-- This content is visible to search engines and helps with SEO ranking -->
    <header>
      <div class="site-title">${siteName}</div>
      <nav>
        <a href="/${locale}/">Home</a> |
        <a href="/${locale}/about">About</a> |
        <a href="/${locale}/services">Services</a> |
        <a href="/${locale}/products">Products</a> |
        <a href="/${locale}/pricing">Pricing</a> |
        <a href="/${locale}/contact">Contact</a>
      </nav>
    </header>
    
    <main>
      ${pageContent}
    </main>
    
    <footer>
      <p>&copy; 2025 ${siteName}. All rights reserved.</p>
      <p>
        <a href="https://www.linkedin.com/company/artificium-informatica">LinkedIn</a> |
        <a href="https://github.com/krzysztofkucmierz">GitHub</a>
      </p>
    </footer>
  </div>
  
  <!-- 
    NOTE: We do NOT load the SPA (/src/main.tsx) here!
    
    Why? Because crawlers need to see this pure HTML content without React taking over.
    
    Regular users are redirected to the SPA via the JavaScript redirect in <head>:
      window.location.href = '${pagePath}';
    
    This ensures:
    - Crawlers see static HTML with full content (optimal SEO)
    - Users get redirected to React SPA (optimal UX)
  -->
</body>
</html>`;
}

const pages = [
  // English pages
  { path: '/en/', locale: 'en', seo: enLanding.seo, data: enLanding },
  { path: '/en/about', locale: 'en', seo: enAbout.seo, data: enAbout },
  { path: '/en/services', locale: 'en', seo: enServices.seo, data: enServices },
  { path: '/en/products', locale: 'en', seo: enProducts.seo, data: enProducts },
  { path: '/en/pricing', locale: 'en', seo: enPricing.seo, data: enPricing },
  { path: '/en/contact', locale: 'en', seo: enContact.seo, data: enContact },
  
  // Polish pages
  { path: '/pl/', locale: 'pl', seo: plLanding.seo, data: plLanding },
  { path: '/pl/about', locale: 'pl', seo: plAbout.seo, data: plAbout },
  { path: '/pl/services', locale: 'pl', seo: plServices.seo, data: plServices },
  { path: '/pl/products', locale: 'pl', seo: plProducts.seo, data: plProducts },
  { path: '/pl/pricing', locale: 'pl', seo: plPricing.seo, data: plPricing },
  { path: '/pl/contact', locale: 'pl', seo: plContact.seo, data: plContact },
];

function main() {
  const outputDir = path.join(__dirname, '..', 'dist-seo');
  
  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  console.log('🚀 Generating SEO HTML files with FULL CONTENT for crawlers...\n');
  console.log('   This will significantly improve your SEO ranking!\n');
  
  pages.forEach(config => {
    const html = generateHTML(config, config.data);
    
    // Create directory structure
    const filePath = config.path.endsWith('/') 
      ? path.join(outputDir, config.path, 'index.html')
      : path.join(outputDir, `${config.path}.html`);
    
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Write HTML file
    fs.writeFileSync(filePath, html, 'utf-8');
    
    // Count content size for reporting
    const contentSize = (html.length / 1024).toFixed(2);
    console.log(`✓ Generated: ${filePath.replace(outputDir, 'dist-seo')} (${contentSize} KB)`);
  });
  
  console.log('\n✨ All SEO files generated with full content!');
  console.log('\n📊 SEO Benefits:');
  console.log('   ✓ Crawlers see complete page content (not just meta tags)');
  console.log('   ✓ All keywords indexed from actual content');
  console.log('   ✓ Proper heading structure (H1, H2, H3)');
  console.log('   ✓ Internal linking for better crawlability');
  console.log('   ✓ Significantly improved search engine rankings');
  console.log('\nNext steps:');
  console.log('1. Run: npm run build');
  console.log('2. Copy SEO files: node tools/copy-seo-files.cjs');
  console.log('3. Deploy to Netlify');
  console.log('\n💡 Tip: Test with curl to see crawler view:');
  console.log('   curl -A "Googlebot" https://artificiuminformatica.pl/en/about');
}

main();
