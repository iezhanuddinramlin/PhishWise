# Cyber Security Engagement 
### Security Testing Plan
### Log Task 3
Role: Cyber Security Consultant
## SEC-01: Safe phishing Links
Testing Method: Inspect simulated phishing links using browser DevTools before clicking them. Click each link and monitor network activity. Test approved simulated links and monitor network activity.
Expected Result: Users cannot be redirected to harmful or unexpected websites by simulated phishing links. Educational links that have been approved stay secure. 
Status: Pending
Evidence: To be added after implementation

## SEC-02: JavaScript Security
Testing Method: Review files for unsafe methods
Expected Result: No untrusted input is executed 
Status: Pending
Evidence: To be added after implementation

## SEC-03: User Privacy
Testing Method: Complete quiz while monitoring cookies
Expected Result: No unnecessary data is collected, stored or transmitted
Status: Pending
Evidence: To be added after implementation

## SEC-04: HTTPS Security
Testing Method: Test the deployed website using HTTP and HTTS. 
Check browser.
Expected Result: Working HTTPS and directing to HTTPS
Status: Pending
Evidence: To be added after implementation

## SEC-05: Third Part Libraries
Testing Method: Review external version and sources for JavaScript and CSS 
Expected Result: All Libraries are from trusted sources
Status: Pending
Evidence: To be added after implementation

## SEC-06: Quiz Security and error Handling
Testing Method: Test repeated submissions, unexpected interactions, and erroneous quiz states and check for security errors.
Expected Result: Unexpected interaction does not cause unsafe behaviour 
Status: Pending
Evidence: To be added implementation


#### Preliminary code review
## File Reviewed: TestPage.html
## Findings
Missing HTML document structure.
Incorrect closing head tag.
Missing closing HTML elements.
No phishing game or JavaScript functionality
visible in the reviewed file.
## Next Step
Review the file after correction and test it.
