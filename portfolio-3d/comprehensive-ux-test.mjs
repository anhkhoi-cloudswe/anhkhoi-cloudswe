import { chromium } from '@playwright/test';
import { writeFileSync } from 'fs';
import path from 'path';

const baseURL = 'http://localhost:3000';

async function runComprehensiveTest() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const report = {
    timestamp: new Date().toISOString(),
    sections: {},
    improvements: [],
    issues: [],
    scores: {}
  };

  console.log('🚀 Starting Comprehensive UI/UX Analysis...\n');

  try {
    // Load page
    console.log('⏳ Loading portfolio...');
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    // Desktop screenshot
    await page.screenshot({ path: 'screenshots/full-desktop.png', fullPage: true });
    console.log('✅ Desktop screenshot saved\n');

    // ===== SECTION 1: HERO SECTION =====
    console.log('1️⃣  ANALYZING HERO SECTION...');
    const heroSection = {
      name: 'Hero Section',
      checks: [],
      score: 0
    };

    // Check 3D canvas quality
    const canvas = await page.locator('canvas').first();
    const canvasVisible = await canvas.isVisible();
    heroSection.checks.push({
      name: '3D Canvas Rendering',
      status: canvasVisible ? '✅' : '❌',
      details: canvasVisible ? 'Canvas is visible and rendering' : 'Canvas not visible'
    });

    // Check hero text
    const heroHeading = await page.locator('h1').first();
    const heroText = await heroHeading.textContent();
    heroSection.checks.push({
      name: 'Hero Heading Present',
      status: heroText && heroText.length > 10 ? '✅' : '❌',
      details: `Heading: "${heroText}"`
    });

    // Check CTA buttons clarity
    const ctaButtons = await page.locator('a[href="#projects"], a[href="#contact"]');
    const ctaCount = await ctaButtons.count();
    heroSection.checks.push({
      name: 'CTA Buttons (Projects & Contact)',
      status: ctaCount >= 2 ? '✅' : '❌',
      details: `Found ${ctaCount} CTA buttons`
    });

    // Check avatar/profile image
    const profileImg = await page.locator('img').filter({ hasText: /avatar|profile/i }).first();
    const imgVisible = await profileImg.isVisible().catch(() => false);
    heroSection.checks.push({
      name: 'Profile Image',
      status: imgVisible ? '✅' : '⚠️',
      details: imgVisible ? 'Profile image visible' : 'Profile image may be hidden on this viewport'
    });

    // Check gradient/visual design
    const hasGradient = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let gradientCount = 0;
      elements.forEach(el => {
        const bg = window.getComputedStyle(el).background;
        const bgImage = window.getComputedStyle(el).backgroundImage;
        if (bg.includes('gradient') || bgImage.includes('gradient')) {
          gradientCount++;
        }
      });
      return gradientCount > 0;
    });
    heroSection.checks.push({
      name: 'Modern Design (Gradients/Effects)',
      status: hasGradient ? '✅' : '⚠️',
      details: hasGradient ? 'Modern gradients detected' : 'Could use more visual effects'
    });

    heroSection.score = heroSection.checks.filter(c => c.status === '✅').length / heroSection.checks.length * 100;
    report.sections.hero = heroSection;

    // ===== SECTION 2: ABOUT SECTION =====
    console.log('\n2️⃣  ANALYZING ABOUT SECTION...');
    await page.evaluate(() => {
      const aboutSection = document.querySelector('[id*="about"]');
      if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);

    const aboutSection = {
      name: 'About Section',
      checks: [],
      score: 0
    };

    // Check tech stack visibility
    const techBadges = await page.locator('[class*="skill"], [class*="tech"]').count();
    aboutSection.checks.push({
      name: 'Tech Stack Display',
      status: techBadges > 10 ? '✅' : techBadges > 5 ? '⚠️' : '❌',
      details: `Found ${techBadges} tech badges`
    });

    // Check about text content
    const aboutText = await page.locator('p').filter({ hasText: /passionate|building|cloud/i }).first().textContent();
    aboutSection.checks.push({
      name: 'About Content Quality',
      status: aboutText && aboutText.length > 50 ? '✅' : '❌',
      details: aboutText ? `Content present (${aboutText.length} chars)` : 'Missing detailed about content'
    });

    // Check capability cards
    const capabilityCards = await page.locator('[class*="card"], [class*="capability"]').count();
    aboutSection.checks.push({
      name: 'Capability Showcase',
      status: capabilityCards >= 4 ? '✅' : capabilityCards > 0 ? '⚠️' : '❌',
      details: `Found ${capabilityCards} capability cards/sections`
    });

    // Check animations
    const hasAnimations = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let animatedCount = 0;
      elements.forEach(el => {
        const anim = window.getComputedStyle(el).animation;
        const trans = window.getComputedStyle(el).transition;
        if (anim !== 'none' || trans !== 'all 0s ease 0s') {
          animatedCount++;
        }
      });
      return animatedCount;
    });
    aboutSection.checks.push({
      name: 'Animations/Transitions',
      status: hasAnimations > 10 ? '✅' : hasAnimations > 0 ? '⚠️' : '❌',
      details: `${hasAnimations} elements with animations`
    });

    aboutSection.score = aboutSection.checks.filter(c => c.status === '✅').length / aboutSection.checks.length * 100;
    report.sections.about = aboutSection;

    // ===== SECTION 3: PROJECTS SECTION =====
    console.log('\n3️⃣  ANALYZING PROJECTS SECTION...');
    await page.evaluate(() => {
      const projectsSection = document.querySelector('[id*="project"]');
      if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);

    const projectsSection = {
      name: 'Projects Section',
      checks: [],
      score: 0
    };

    // Check project cards
    const projectCards = await page.locator('[class*="project"], article').count();
    projectsSection.checks.push({
      name: 'Project Cards Display',
      status: projectCards >= 3 ? '✅' : projectCards > 0 ? '⚠️' : '❌',
      details: `Found ${projectCards} project cards`
    });

    // Check project images
    const projectImages = await page.locator('img[alt*="project"], img[src*="project"]').count();
    projectsSection.checks.push({
      name: 'Project Visual Previews',
      status: projectImages >= 2 ? '✅' : projectImages > 0 ? '⚠️' : '❌',
      details: `Found ${projectImages} project preview images`
    });

    // Check project descriptions
    const projectDescriptions = await page.locator('h3, h4').filter({ hasText: /project|system|platform/i }).count();
    projectsSection.checks.push({
      name: 'Project Titles/Descriptions',
      status: projectDescriptions >= 3 ? '✅' : projectDescriptions > 0 ? '⚠️' : '❌',
      details: `Found ${projectDescriptions} project titles`
    });

    // Check CTAs for projects
    const projectCTAs = await page.locator('a[href*="github"], a[href*="live"], a[href*="demo"]').count();
    projectsSection.checks.push({
      name: 'Project Action Links (GitHub/Live Demo)',
      status: projectCTAs >= 4 ? '✅' : projectCTAs > 0 ? '⚠️' : '❌',
      details: `Found ${projectCTAs} project links`
    });

    // Check project categorization/filters
    const filters = await page.locator('button[class*="filter"], [class*="tab"]').count();
    projectsSection.checks.push({
      name: 'Project Filtering/Categorization',
      status: filters >= 3 ? '✅' : filters > 0 ? '⚠️' : '❌',
      details: `Found ${filters} filter/tab options`
    });

    projectsSection.score = projectsSection.checks.filter(c => c.status === '✅').length / projectsSection.checks.length * 100;
    report.sections.projects = projectsSection;

    // ===== SECTION 4: CONTACT SECTION =====
    console.log('\n4️⃣  ANALYZING CONTACT SECTION...');
    await page.evaluate(() => {
      const contactSection = document.querySelector('[id*="contact"], footer');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);

    const contactSection = {
      name: 'Contact Section',
      checks: [],
      score: 0
    };

    // Check contact form/email
    const emailLink = await page.locator('a[href^="mailto"]').first();
    const emailVisible = await emailLink.isVisible().catch(() => false);
    contactSection.checks.push({
      name: 'Email Contact Option',
      status: emailVisible ? '✅' : '❌',
      details: emailVisible ? 'Email link visible' : 'Email contact not visible'
    });

    // Check social links
    const socialLinks = await page.locator('a[href*="github"], a[href*="linkedin"], a[href*="twitter"]').count();
    contactSection.checks.push({
      name: 'Social Links',
      status: socialLinks >= 3 ? '✅' : socialLinks > 0 ? '⚠️' : '❌',
      details: `Found ${socialLinks} social links`
    });

    // Check CTA clarity
    const contactCTA = await page.locator('button, a').filter({ hasText: /contact|email|get in touch|connect/i }).count();
    contactSection.checks.push({
      name: 'Clear Call-to-Action',
      status: contactCTA > 0 ? '✅' : '❌',
      details: `Found ${contactCTA} contact CTAs`
    });

    contactSection.score = contactSection.checks.filter(c => c.status === '✅').length / contactSection.checks.length * 100;
    report.sections.contact = contactSection;

    // ===== SECTION 5: OVERALL UX METRICS =====
    console.log('\n5️⃣  ANALYZING OVERALL UX METRICS...');
    const uxMetrics = {
      name: 'Overall UX Quality',
      checks: [],
      score: 0
    };

    // Load time
    const navigationTiming = JSON.parse(
      await page.evaluate(() => JSON.stringify(performance.getEntriesByType('navigation')[0]))
    );
    const loadTime = navigationTiming.loadEventEnd - navigationTiming.fetchStart;
    uxMetrics.checks.push({
      name: 'Page Load Performance',
      status: loadTime < 3000 ? '✅' : loadTime < 5000 ? '⚠️' : '❌',
      details: `Load time: ${Math.round(loadTime)}ms`
    });

    // Responsive design
    const originalViewport = { width: 1920, height: 1080 };
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'screenshots/mobile-view.png' });
    
    const mobileLayout = await page.evaluate(() => {
      const body = document.body;
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        scrollWidth: body.scrollWidth,
        overlaps: window.innerWidth < body.scrollWidth
      };
    });
    
    uxMetrics.checks.push({
      name: 'Mobile Responsiveness',
      status: !mobileLayout.overlaps ? '✅' : '⚠️',
      details: mobileLayout.overlaps ? 'Some overflow on mobile' : 'Mobile layout looks good'
    });

    // Reset to desktop
    await page.setViewportSize(originalViewport);
    await page.waitForTimeout(500);

    // Accessibility
    const a11yIssues = await page.evaluate(() => {
      let issues = 0;
      // Check for missing alt text
      const imgNoAlt = document.querySelectorAll('img:not([alt])');
      issues += imgNoAlt.length;
      // Check for buttons without labels
      const buttonsNoText = document.querySelectorAll('button:empty, a:empty');
      issues += buttonsNoText.length;
      // Check for missing role attributes on interactive elements
      const linksNoRole = document.querySelectorAll('div[onclick]');
      issues += linksNoRole.length;
      return issues;
    });
    
    uxMetrics.checks.push({
      name: 'Accessibility (A11y)',
      status: a11yIssues === 0 ? '✅' : a11yIssues < 5 ? '⚠️' : '❌',
      details: `${a11yIssues} accessibility issues found`
    });

    // Color contrast & visibility
    const textElements = await page.locator('p, h1, h2, h3, h4, span').count();
    uxMetrics.checks.push({
      name: 'Text Content Visibility',
      status: textElements > 20 ? '✅' : textElements > 10 ? '⚠️' : '❌',
      details: `Found ${textElements} text elements`
    });

    // Interactive elements hover states
    const hasHoverStates = await page.evaluate(() => {
      const buttons = document.querySelectorAll('button, a[href*="#"], a[href^="http"]');
      let hoverCount = 0;
      buttons.forEach(btn => {
        const hoverStyle = window.getComputedStyle(btn, ':hover');
        const style = window.getComputedStyle(btn);
        if (style.cursor === 'pointer') hoverCount++;
      });
      return hoverCount;
    });
    
    uxMetrics.checks.push({
      name: 'Interactive Element Feedback',
      status: hasHoverStates > 5 ? '✅' : hasHoverStates > 0 ? '⚠️' : '❌',
      details: `${hasHoverStates} elements with pointer cursor`
    });

    uxMetrics.score = uxMetrics.checks.filter(c => c.status === '✅').length / uxMetrics.checks.length * 100;
    report.sections.uxMetrics = uxMetrics;

    // ===== CALCULATE OVERALL SCORE =====
    const allScores = Object.values(report.sections).map(s => s.score);
    const overallScore = Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);
    report.overallScore = overallScore;

    // ===== IDENTIFY IMPROVEMENTS & ISSUES =====
    console.log('\n📊 GENERATING RECOMMENDATIONS...');
    Object.entries(report.sections).forEach(([key, section]) => {
      section.checks.forEach(check => {
        if (check.status === '❌') {
          report.issues.push({
            severity: 'HIGH',
            section: section.name,
            issue: check.name,
            details: check.details
          });
        } else if (check.status === '⚠️') {
          report.issues.push({
            severity: 'MEDIUM',
            section: section.name,
            issue: check.name,
            details: check.details
          });
        } else {
          report.improvements.push({
            section: section.name,
            achievement: check.name,
            details: check.details
          });
        }
      });
    });

    // ===== PRINT REPORT =====
    console.log('\n' + '='.repeat(70));
    console.log('📊 COMPREHENSIVE UI/UX ANALYSIS REPORT');
    console.log('='.repeat(70));
    
    console.log(`\n🎯 OVERALL SCORE: ${overallScore}% (${overallScore >= 80 ? '✅ EXCELLENT' : overallScore >= 60 ? '⚠️ GOOD' : '❌ NEEDS WORK'})`);
    
    console.log('\n✅ WHAT\'S WORKING WELL:');
    report.improvements.forEach(imp => {
      console.log(`  • [${imp.section}] ${imp.achievement}`);
      console.log(`    └─ ${imp.details}`);
    });

    if (report.issues.length > 0) {
      console.log('\n⚠️ ISSUES FOUND:');
      report.issues.forEach(issue => {
        const icon = issue.severity === 'HIGH' ? '❌' : '⚠️';
        console.log(`  ${icon} [${issue.section}] ${issue.issue}`);
        console.log(`     └─ ${issue.details}`);
      });
    }

    console.log('\n📈 SECTION SCORES:');
    Object.entries(report.sections).forEach(([key, section]) => {
      const bar = '█'.repeat(Math.round(section.score / 10)) + '░'.repeat(10 - Math.round(section.score / 10));
      console.log(`  ${section.name.padEnd(25)} [${bar}] ${Math.round(section.score)}%`);
    });

    console.log('\n' + '='.repeat(70));
    console.log('📸 Screenshots saved to screenshots/ folder');
    console.log('📄 Full report saved to comprehensive-ux-report.json');
    console.log('='.repeat(70));

    // Save report
    writeFileSync('comprehensive-ux-report.json', JSON.stringify(report, null, 2));

  } catch (error) {
    console.error('❌ Test Error:', error.message);
    report.error = error.message;
  } finally {
    await browser.close();
  }

  return report;
}

console.log('🎬 Starting Comprehensive UI/UX Test\n');
await runComprehensiveTest().catch(console.error);
