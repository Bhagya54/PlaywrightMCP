# Test Plan: VWO Login Feature

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Antigravity AI |
| **Date** | 2026-04-28 |
| **Environment** | Production |
| **Browser** | Chrome (Headless) |

---

## 1. Introduction

This test plan describes the testing approach for the **VWO Login Feature** located at https://app.vwo.com/. It outlines the scope, test strategy, resources, schedule, and deliverables for the testing effort.

## 2. Objectives

- Verify core login functionality works as expected for registered users.
- Identify defects in the authentication flow before production release.
- Ensure all UI elements (email, password, buttons) are present and functional.
- Validate social and SSO login redirection paths.

## 3. Scope

### In Scope
- Verification of UI elements: Logo, Email Field, Password Field, Sign-in Button.
- Functional testing of "Forgot Password?" link.
- Functional testing of "Remember me" checkbox.
- Integration testing for "Sign in with Google", "Sign in using SSO", and "Sign in with Passkey".
- Error handling for invalid inputs (empty fields, incorrect email format).

### Out of Scope
- Account creation/Signup flow (Start a FREE TRIAL).
- Verification of actual login success into the dashboard (requires valid credentials).
- Performance and Load testing of the login page.
- Security/Penetration testing of the auth tokens.

## 4. Test Strategy

### Test Approach
- **Automation Tool:** Playwright with @playwright/test
- **Test Type:** End-to-end functional testing
- **Browser:** Chrome
- **Environment:** Production

### Test Levels
- Smoke Testing: Critical login path check.
- Functional Testing: UI elements and link redirections.
- Negative Testing: Invalid credentials, empty fields, password toggle.

## 5. Test Environment

| Component | Details |
|-----------|---------|
| Application URL | https://app.vwo.com/ |
| Browser | Chrome v120+ |
| OS | Windows (Simulation) |
| Framework | Playwright v1.40+ |
| Reporter | HTML + Markdown |

## 6. Entry Criteria

- Application URL is accessible.
- Playwright environment is configured.
- Test screenshot is available for UI reference.

## 7. Exit Criteria

- All planned test cases for the login page are executed.
- UI elements match the provided screenshot reference.
- All high-priority redirection links are validated.

## 8. Test Cases Summary

| ID | Description | Expected Result |
|----|-------------|-----------------|
| TC01 | Verify page title and VWO logo | Title is "Login - VWO" and logo is visible |
| TC02 | Verify email and password input fields | Fields are editable and have correct placeholders |
| TC03 | Verify password toggle visibility | Clicking eye icon toggles password visibility |
| TC04 | Verify "Sign in" button state | Button is clickable and triggers validation |
| TC05 | Verify "Forgot Password?" redirection | Redirects to the password recovery page |
| TC06 | Verify Social/SSO login options | Google, SSO, and Passkey buttons are present and redirect to respective auth providers |
| TC07 | Negative: Login with empty fields | Proper error messages are displayed |
| TC08 | Negative: Invalid email format | Validation error "Invalid Email" is shown |

## 9. Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Third-party auth down (Google) | Medium | Mock social login or skip if unavailable |
| Dynamic UI changes | Low | Use robust CSS/XPath selectors |
| Captcha/Bot protection | High | Implement human-in-the-loop or bypass for testing if possible |

## 10. Schedule

| Phase | Duration |
|-------|----------|
| Test Planning | 0.5 day |
| Test Case Design | 0.5 day |
| Test Execution | 1 day |
| Defect Reporting | Ongoing |
| Test Closure | 0.5 day |

## 11. Deliverables

- [x] Test Plan (this document)
- [ ] Test Cases Document
- [ ] Test Execution Report (HTML)
- [ ] Defect Reports (Jira tickets)
- [ ] Test Summary Report

![VWO Login Screenshot](./vwo_login.png)
