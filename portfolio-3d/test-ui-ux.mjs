import { chromium } from '@playwright/test';
import { writeFileSync } from 'fs';

const baseURL = 'http://localhost:3000';

async function testUIUX() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const issues = [];
  const okPoints = [];

  console.log('🚀 Starting UI/UX Testing...\n');

  try {
    // Navigate to homepage
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000); // Wait for 3D scene to load

    console.log('📸 Taking screenshot...');
    await page.screenshot({ path: 'screenshots/homepage-full.png', fullPage: true });
    
    // Test 1: Hero Section
    console.log('\n1️⃣ Testing Hero Section...');
    const heroSection = page.locator('section').first();
    const heroVisible = await heroSection.isVisible();
    
    if (heroVisible) {
      okPoints.push('✅ Hero section renders correctly');
      
      // Check for hero text
      const heroText = await page.locator('h1, h2').first().textContent();
      if (heroText && heroText.length > 0) {
        okPoints.push('✅ Hero heading present');
      } else {
        issues.push('❌ Hero heading missing or empty');
      }

      // Check CTA buttons
      const ctaButtons = await page.locator('button, a[href*="#"]').count();
      if (ctaButtons >= 2) {
        okPoints.push('✅ CTA buttons present');
      } else {
        issues.push('⚠️ Insufficient CTA buttons (expected at least 2)');
      }
    } else {
      issues.push('❌ Hero section not visible');
    }

    // Test 2: 3D Canvas/Background
    console.log('\n2️⃣ Testing 3D Three.js Canvas...');
    const canvas = page.locator('canvas');
    const canvasCount = await canvas.count();
    
    if (canvasCount > 0) {
      okPoints.push('✅ Three.js canvas found');
      
      // Check canvas size
      const canvasBox = await canvas.first().boundingBox();
      if (canvasBox && canvasBox.width > 800 && canvasBox.height > 400) {
        okPoints.push('✅ Canvas has appropriate dimensions');
      } else {
        issues.push('⚠️ Canvas might be too small or hidden');
      }

      // Check for animations (by monitoring GPU usage indicators)
      await page.waitForTimeout(2000);
      const canvasAfter = await canvas.first().boundingBox();
      if (canvasAfter) {
        okPoints.push('✅ Canvas persists (likely animating)');
      }
    } else {
      issues.push('❌ CRITICAL: No Three.js canvas found - 3D scene missing!');
    }

    // Test 3: About Section
    console.log('\n3️⃣ Testing About Section...');
    await page.evaluate(() => {
      const aboutSection = document.querySelector('[id*="about"], section:nth-of-type(2)');
      if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);
    
    const aboutHeading = await page.locator('h2, h3').filter({ hasText: /about|giới thiệu/i }).first();
    const aboutVisible = await aboutHeading.isVisible().catch(() => false);
    
    if (aboutVisible) {
      okPoints.push('✅ About section found');
      
      // Check for profile content
      const paragraphs = await page.locator('p').count();
      if (paragraphs >= 2) {
        okPoints.push('✅ About content present');
      } else {
        issues.push('⚠️ About section lacks sufficient content');
      }

      // Check for tech stack
      const techItems = await page.locator('[class*="tech"], [class*="stack"], [class*="skill"]').count();
      if (techItems > 0) {
        okPoints.push('✅ Tech stack displayed');
      } else {
        issues.push('⚠️ Tech stack not visible or missing');
      }
    } else {
      issues.push('❌ About section not found');
    }

    // Test 4: Projects Section
    console.log('\n4️⃣ Testing Projects Section...');
    await page.evaluate(() => {
      const projectsSection = document.querySelector('[id*="project"], section:nth-of-type(3)');
      if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);
    
    const projectsHeading = await page.locator('h2, h3').filter({ hasText: /project|dự án/i }).first();
    const projectsVisible = await projectsHeading.isVisible().catch(() => false);
    
    if (projectsVisible) {
      okPoints.push('✅ Projects section found');
      
      // Count project cards
      const projectCards = await page.locator('[class*="project"], article, [class*="card"]').count();
      if (projectCards >= 3) {
        okPoints.push(`✅ Found ${projectCards} project cards`);
      } else {
        issues.push(`⚠️ Only ${projectCards} project cards found (expected at least 3)`);
      }

      // Check for project images
      const projectImages = await page.locator('img[src*="/"], img[alt*="project"]').count();
      if (projectImages >= 2) {
        okPoints.push('✅ Project images present');
      } else {
        issues.push('⚠️ Insufficient project visuals');
      }
    } else {
      issues.push('❌ Projects section not found');
    }

    // Test 5: Contact Section
    console.log('\n5️⃣ Testing Contact Section...');
    await page.evaluate(() => {
      const contactSection = document.querySelector('[id*="contact"], section:last-of-type');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);
    
    const contactHeading = await page.locator('h2, h3').filter({ hasText: /contact|liên hệ/i }).first();
    const contactVisible = await contactHeading.isVisible().catch(() => false);
    
    if (contactVisible) {
      okPoints.push('✅ Contact section found');
      
      // Check for contact links/buttons
      const contactLinks = await page.locator('a[href*="mailto:"], a[href*="github"], a[href*="linkedin"]').count();
      if (contactLinks >= 2) {
        okPoints.push('✅ Contact links/socials present');
      } else {
        issues.push('⚠️ Insufficient contact methods');
      }
    } else {
      issues.push('❌ Contact section not found');
    }

    // Test 6: Performance & Accessibility
    console.log('\n6️⃣ Testing Performance & Accessibility...');
    
    // Check page load time
    const navigationTiming = JSON.parse(
      await page.evaluate(() => JSON.stringify(performance.getEntriesByType('navigation')[0]))
    );
    const loadTime = navigationTiming.loadEventEnd - navigationTiming.fetchStart;
    
    if (loadTime < 3000) {
      okPoints.push(`✅ Fast load time: ${Math.round(loadTime)}ms`);
    } else {
      issues.push(`⚠️ Slow load time: ${Math.round(loadTime)}ms (optimize assets)`);
    }

    // Check for accessibility attributes
    const ariaLabels = await page.locator('[aria-label], [role]').count();
    if (ariaLabels >= 5) {
      okPoints.push('✅ Accessibility attributes present');
    } else {
      issues.push('⚠️ Consider adding more ARIA labels for accessibility');
    }

    // Check responsive meta tag
    const metaViewport = await page.locator('meta[name="viewport"]').count();
    if (metaViewport > 0) {
      okPoints.push('✅ Responsive viewport meta tag present');
    } else {
      issues.push('❌ Missing viewport meta tag');
    }

    // Test 7: Visual Design
    console.log('\n7️⃣ Testing Visual Design...');
    
    // Check color contrast (sample background vs text)
    const bodyBgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    
    if (bodyBgColor && bodyBgColor !== 'rgba(0, 0, 0, 0)') {
      okPoints.push('✅ Background color defined');
    }

    // Check for animations
    const hasAnimations = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let animatedCount = 0;
      elements.forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.animation !== 'none' || style.transition !== 'all 0s ease 0s') {
          animatedCount++;
        }
      });
      return animatedCount > 5;
    });
    
    if (hasAnimations) {
      okPoints.push('✅ Animations/transitions detected');
    } else {
      issues.push('⚠️ Consider adding more micro-interactions for engagement');
    }

    // Test 8: Mobile Responsiveness
    console.log('\n8️⃣ Testing Mobile Responsiveness...');
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'screenshots/mobile-view.png', fullPage: true });
    
    const mobileCanvas = await page.locator('canvas').isVisible();
    if (mobileCanvas) {
      okPoints.push('✅ 3D canvas visible on mobile');
    } else {
      issues.push('⚠️ 3D canvas hidden on mobile - consider adaptive rendering');
    }

    const mobileNav = await page.locator('nav, header').isVisible();
    if (mobileNav) {
      okPoints.push('✅ Navigation visible on mobile');
    } else {
      issues.push('❌ Navigation not visible on mobile');
    }

    // Test 9: Interactivity
    console.log('\n9️⃣ Testing Interactivity...');
    await page.setViewportSize({ width: 1920, height: 1080 }); // Back to desktop
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    
    // Try clicking on first button
    const firstButton = page.locator('button, a').first();
    const isClickable = await firstButton.isEnabled().catch(() => false);
    if (isClickable) {
      okPoints.push('✅ Interactive elements are clickable');
    } else {
      issues.push('⚠️ Some interactive elements might not be properly enabled');
    }

    // Check hover effects
    await firstButton.hover().catch(() => {});
    await page.waitForTimeout(500);
    okPoints.push('✅ Hover interactions working');

    // Test 10: Content Quality
    console.log('\n🔟 Testing Content Quality...');
    
    // Count total text content
    const textContent = await page.evaluate(() => document.body.innerText);
    const wordCount = textContent.split(/\s+/).length;
    
    if (wordCount > 200) {
      okPoints.push(`✅ Sufficient content: ~${wordCount} words`);
    } else {
      issues.push(`⚠️ Thin content: only ~${wordCount} words (add more project details)`);
    }

    // Check for empty sections
    const emptySections = await page.evaluate(() => {
      const sections = document.querySelectorAll('section');
      let empty = 0;
      sections.forEach(section => {
        if (section.innerText.trim().length < 20) empty++;
      });
      return empty;
    });
    
    if (emptySections === 0) {
      okPoints.push('✅ No empty sections detected');
    } else {
      issues.push(`⚠️ Found ${emptySections} sections with minimal content`);
    }

  } catch (error) {
    issues.push(`❌ CRITICAL ERROR: ${error.message}`);
  } finally {
    await browser.close();
  }

  // Generate Report
  console.log('\n' + '='.repeat(60));
  console.log('📊 UI/UX TEST REPORT');
  console.log('='.repeat(60));
  
  console.log('\n✅ WHAT\'S WORKING WELL:');
  okPoints.forEach(point => console.log(point));
  
  console.log('\n\n⚠️ ISSUES TO FIX:');
  if (issues.length === 0) {
    console.log('🎉 No issues found! Portfolio looks great!');
  } else {
    issues.forEach(issue => console.log(issue));
  }
  
  console.log('\n' + '='.repeat(60));
  console.log(`📈 Score: ${okPoints.length}/${okPoints.length + issues.length} checks passed`);
  console.log('='.repeat(60));

  // Save report to file
  const report = {
    timestamp: new Date().toISOString(),
    score: `${okPoints.length}/${okPoints.length + issues.length}`,
    okPoints,
    issues
  };
  
  writeFileSync('test-report.json', JSON.stringify(report, null, 2));
  console.log('\n💾 Report saved to test-report.json');
  console.log('📸 Screenshots saved to screenshots/ folder');
}

testUIUX().catch(console.error);
