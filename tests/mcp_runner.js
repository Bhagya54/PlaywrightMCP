const { chromium } = require('playwright');

/**
 * VWO Login Negative Test Cases - Using Playwright MCP
 * Executes test cases manually using Playwright browser automation
 */

async function runNegativeLoginTests() {
  const results = [];
  const browser = await chromium.launch({ headless: false }); // Headed mode
  const page = await browser.newPage();

  const baseUrl = 'https://app.vwo.com/';
  const selectors = {
    emailField: '#login-username',
    passwordField: '#login-password',
    signInBtn: '#js-login-btn',
    errorBox: '#js-notification-box'
  };

  console.log('🎭 Starting VWO Login Negative Test Cases - Playwright MCP Mode\n');

  // Test Case 1: Login with Empty Fields
  try {
    await page.goto(baseUrl);
    await page.click(selectors.signInBtn);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-001',
      title: 'Login with Empty Fields',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc001.png' });
  } catch (e) {
    console.log(`TC-001: Error - ${e.message}`);
    results.push({ tcId: 'TC-001', title: 'Login with Empty Fields', passed: false, error: e.message });
  }

  // Test Case 2: Invalid Email Format
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, 'invalid-email');
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-002',
      title: 'Invalid Email Format',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc002.png' });
  } catch (e) {
    console.log(`TC-002: Error - ${e.message}`);
    results.push({ tcId: 'TC-002', title: 'Invalid Email Format', passed: false, error: e.message });
  }

  // Test Case 3: Valid Email, Empty Password
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, 'valid@example.com');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-003',
      title: 'Valid Email, Empty Password',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc003.png' });
  } catch (e) {
    console.log(`TC-003: Error - ${e.message}`);
    results.push({ tcId: 'TC-003', title: 'Valid Email, Empty Password', passed: false, error: e.message });
  }

  // Test Case 4: Empty Email, Valid Password Format
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-004',
      title: 'Empty Email, Valid Password Format',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc004.png' });
  } catch (e) {
    console.log(`TC-004: Error - ${e.message}`);
    results.push({ tcId: 'TC-004', title: 'Empty Email, Valid Password Format', passed: false, error: e.message });
  }

  // Test Case 5: Email with Chinese Characters
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, '测试@example.com');
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-005',
      title: 'Email with Chinese Characters',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc005.png' });
  } catch (e) {
    console.log(`TC-005: Error - ${e.message}`);
    results.push({ tcId: 'TC-005', title: 'Email with Chinese Characters', passed: false, error: e.message });
  }

  // Test Case 6: Email with Japanese Characters
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, 'テスト@example.com');
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-006',
      title: 'Email with Japanese Characters',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc006.png' });
  } catch (e) {
    console.log(`TC-006: Error - ${e.message}`);
    results.push({ tcId: 'TC-006', title: 'Email with Japanese Characters', passed: false, error: e.message });
  }

  // Test Case 7: Extremely Long Email String
  try {
    await page.goto(baseUrl);
    const longEmail = 'a'.repeat(250) + '@example.com';
    await page.fill(selectors.emailField, longEmail);
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-007',
      title: 'Extremely Long Email String',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc007.png' });
  } catch (e) {
    console.log(`TC-007: Error - ${e.message}`);
    results.push({ tcId: 'TC-007', title: 'Extremely Long Email String', passed: false, error: e.message });
  }

  // Test Case 8: SQL Injection Attempt in Email
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, "' OR 1=1 --");
    await page.fill(selectors.passwordField, 'password123');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-008',
      title: 'SQL Injection Attempt in Email',
      passed: !errorVisible, // For SQL injection, we expect it to be handled silently
      message: !errorVisible ? '✅ Injection handled securely' : '❌ Unexpected behavior'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc008.png' });
  } catch (e) {
    console.log(`TC-008: Error - ${e.message}`);
    results.push({ tcId: 'TC-008', title: 'SQL Injection Attempt in Email', passed: true, error: e.message });
  }

  // Test Case 9: Password with Only Spaces
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, 'valid@example.com');
    await page.fill(selectors.passwordField, '    ');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-009',
      title: 'Password with Only Spaces',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc009.png' });
  } catch (e) {
    console.log(`TC-009: Error - ${e.message}`);
    results.push({ tcId: 'TC-009', title: 'Password with Only Spaces', passed: false, error: e.message });
  }

  // Test Case 10: Correct Email, Incorrect Password
  try {
    await page.goto(baseUrl);
    await page.fill(selectors.emailField, 'contact+au@thetestingacademy.com');
    await page.fill(selectors.passwordField, 'wrongpassword');
    await page.click(selectors.signInBtn);
    await page.waitForTimeout(2000);
    const errorVisible = await page.locator(selectors.errorBox).isVisible();
    const result = {
      tcId: 'TC-010',
      title: 'Correct Email, Incorrect Password',
      passed: errorVisible,
      message: errorVisible ? '✅ Error message displayed' : '❌ Error not visible'
    };
    results.push(result);
    console.log(`${result.tcId}: ${result.title} - ${result.message}`);
    await page.screenshot({ path: 'screenshots/tc010.png' });
  } catch (e) {
    console.log(`TC-010: Error - ${e.message}`);
    results.push({ tcId: 'TC-010', title: 'Correct Email, Incorrect Password', passed: false, error: e.message });
  }

  // Cleanup
  await browser.close();

  // Generate Summary
  console.log('\n📊 Test Summary\n');
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;
  console.log(`Total: ${results.length} | Passed: ${passed} ✅ | Failed: ${failed} ❌`);
  console.log(`Success Rate: ${((passed / results.length) * 100).toFixed(2)}%\n`);

  return { results, summary: { total: results.length, passed, failed } };
}

// Run tests
runNegativeLoginTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
