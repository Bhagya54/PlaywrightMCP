# Test Cases: VWO Login - Invalid Scenarios

| Field | Value |
|-------|-------|
| **Version** | 1.0.0 |
| **Author** | Antigravity AI |
| **Date** | 2026-04-28 |
| **Total Test Cases** | 10 |

---

## Test Cases

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Category | Spec File |
|-------|-------|---------------|-------|-----------------|----------|----------|-----------|
| **TC-001** | Login with Empty Fields | Browser on Login Page | 1. Leave Email empty.<br>2. Leave Password empty.<br>3. Click 'Sign in'. | Error "Your email, password, IP address or location did not match" is displayed. | High | Negative | login_negative.spec.js |
| **TC-002** | Invalid Email Format | Browser on Login Page | 1. Enter "invalid-email" (no @).<br>2. Enter any password.<br>3. Click 'Sign in'. | Inline validation "Please enter a valid email" or generic error is shown. | High | Negative | login_negative.spec.js |
| **TC-003** | Valid Email, Empty Password | Browser on Login Page | 1. Enter valid email format.<br>2. Leave Password empty.<br>3. Click 'Sign in'. | Error "Your email, password, IP address or location did not match" is displayed. | Medium | Negative | login_negative.spec.js |
| **TC-004** | Empty Email, Valid Password Format | Browser on Login Page | 1. Leave Email empty.<br>2. Enter valid password format.<br>3. Click 'Sign in'. | Error "Your email, password, IP address or location did not match" is displayed. | Medium | Negative | login_negative.spec.js |
| **TC-005** | Email with Chinese Characters | Browser on Login Page | 1. Enter "测试@example.com".<br>2. Enter any password.<br>3. Click 'Sign in'. | System should handle Unicode or show invalid format error. | Low | Negative | login_negative.spec.js |
| **TC-006** | Email with Japanese Characters | Browser on Login Page | 1. Enter "テスト@example.com".<br>2. Enter any password.<br>3. Click 'Sign in'. | System should handle Unicode or show invalid format error. | Low | Negative | login_negative.spec.js |
| **TC-007** | Extremely Long Email String | Browser on Login Page | 1. Enter 255+ characters email.<br>2. Enter any password.<br>3. Click 'Sign in'. | Field should either limit input or show "Email too long" error. | Low | Negative | login_negative.spec.js |
| **TC-008** | SQL Injection Attempt in Email | Browser on Login Page | 1. Enter `' OR 1=1 --` in email.<br>2. Enter any password.<br>3. Click 'Sign in'. | System should sanitize input and show generic error, no crash. | High | Negative | login_negative.spec.js |
| **TC-009** | Password with Only Spaces | Browser on Login Page | 1. Enter valid email.<br>2. Enter "    " (4 spaces) as password.<br>3. Click 'Sign in'. | System should trim spaces or treat as empty, showing error. | Medium | Negative | login_negative.spec.js |
| **TC-010** | Correct Email, Incorrect Password | Browser on Login Page | 1. Enter a registered email.<br>2. Enter an incorrect password.<br>3. Click 'Sign in'. | Error "Your email, password, IP address or location did not match" is displayed. | High | Negative | login_negative.spec.js |

---

## Summary

| Priority | Count |
|----------|-------|
| High | 4 |
| Medium | 3 |
| Low | 3 |
| **Total** | **10** |

| Category | Count |
|----------|-------|
| Smoke | 0 |
| Functional | 0 |
| Negative | 10 |
