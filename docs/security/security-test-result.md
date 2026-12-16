### PhishWise: Security Testing Results
## Sec-01 Safe Phishing Links
Date 07/12/2026
Role: Cyber Security Consultant
Environment: Localhost
Browser: Microsoft Edge
### File tested: suspiciouslinks.html

Expected result: The provided simulated phishing example should remain
non/clickable and use reserved fictional domain.
### Actual Result for the Testing
Domain                       Non-clickable    Reserved    Result
micros0ft.com                   Yes             No           Fail
portal.uni.example              Yes             Yes          PASS
amazon-security-check.net       Yes             No           Fail
paypa1.com                      Yes             No           Fail

### Recommendation
Tested examples were displayed as non-clickable text. Please replace non-reserved 
domain with fictional .example, so that retesting will succeed after the implementation. 

# Test Evidence                           
Sec-01-01 <img width="1835" height="971" alt="Screenshot 2026-12-07 223256" src="https://github.com/user-attachments/assets/60924a5f-cdd4-4e98-9854-33575699e315" />
Sec-01-02 <img width="1919" height="917" alt="Screenshot 2026-12-07 223829" src="https://github.com/user-attachments/assets/52266068-894d-4afa-9821-51eacb246f0b" />
Sec-01-03 <img width="1902" height="967" alt="Screenshot 2026-12-07 223013" src="https://github.com/user-attachments/assets/3234e997-4d38-4eac-bb13-eb5a5b6b37ec" />
Sec-01-04 <img width="1915" height="909" alt="Screenshot 2026-12-07 230225" src="https://github.com/user-attachments/assets/f5c13d31-825a-4249-a5fd-1cd21de8911c" />
### Sec-01 suspiciouslinks.html - Retesting results
## Date 12/12/2026
## File: Suspicious links
## Method: VS Code
In the educational page page, all 3 previously identified non-reserved domains remain unchanged.
Pease replace the domains with reserved fictional .example domain
 Retest outcome: fail
 responsible for correction: developers
 # Retest Evidence : 
 <img width="940" height="550" alt="image" src="https://github.com/user-attachments/assets/bac621d2-1b55-4d73-9eca-81d1fd3500ef" />
 <img width="940" height="543" alt="image" src="https://github.com/user-attachments/assets/6c2d4a40-60dd-4768-acdd-dd365c387b31" />
<img width="940" height="545" alt="image" src="https://github.com/user-attachments/assets/dfd33689-ce98-4fad-8132-8f8135b983ec" />


### Sec-02: JavaScrip 
## Date: 13/12/2026
## Method: VS Code and Microsoft Edge DevTools
## Result: Pass
On static testing only One innerHTML occurrence in main.js in line 6 uses predefined template paths.
There is no user-controlled input or script references identified.
However, 4 textContent uses were found in the code. There were no matches for document, outerHTML and also for insertAdjacentHTML.
On quiz page 4 passes identified, such as loading, feedback, reset and progrissin.
First attempt scoring 8/9, then re-completing the quiz with 9/9 score confirms the normal website behaviour.
There was no JavaScript error observed in the website.
## Evidence
Source serach and reviw screenshots
<img width="940" height="307" alt="image" src="https://github.com/user-attachments/assets/45da27c8-0870-48f7-9f80-3d61a8a79b27" />
<img width="940" height="292" alt="image" src="https://github.com/user-attachments/assets/598d3525-d17b-425a-b936-ad3f7b8ab5fb" />
<img width="940" height="488" alt="image" src="https://github.com/user-attachments/assets/2747fc60-4602-4862-9ea3-69d56356b4f3" />
<img width="940" height="268" alt="image" src="https://github.com/user-attachments/assets/02473a9e-c937-4546-8c54-3c7d7aea4025" />
<img width="940" height="321" alt="image" src="https://github.com/user-attachments/assets/ca9c2baa-254d-42a1-8aba-559091ee23b4" />
<img width="940" height="311" alt="image" src="https://github.com/user-attachments/assets/ffa4c342-18d7-4b06-8c1f-51b2e122fc57" />

Quiz compeletion and reset evidence
<img width="940" height="345" alt="image" src="https://github.com/user-attachments/assets/daaf3e82-15d4-4c5d-96b0-b0ad3451a1db" />





## SEC-03: User Privacy Testing
### Date: 13/12/2026
### Tool used: VS Code, live server and Developer Tools
### Test Result: Pass
I tested PhishWise website in order to check weather unnecessary personal data or
quiz responses were collected, transmitted or stored.
The table below shows the security test checks that carried out including test result
and status weather is pass or fail.

## Tabele

Security check	      Result   	            Status
1- Cookies          	   0 entries	         pass
2- Quiz Completion      	9/9	              pass
3- Source code	     There is no active 
                  tracking code found      pass
4- Fetch/XHR	      0 of 57 requests	       pass
5- SessionStorage	   Live server:
                  only showed flag	        pass
6- LocalStorage	       0 entries           pass
7- External Request	 18 recognised
                      Bootstrap
                      CDN requests	        pass
8- IndexedDB		       No database found     pass
9- POST request	     0 of 57 requests	     pass

### Results and Suggestions
Local HTML templates are retrieved using the get() function. The analytics reference is just a gitignore comment. There is no personal information in the Session Storage item, which seems to be connected to Live Server. 
# Recommended Action
To minimise dependency on outside services, I recommend hosting Bootstrap libraries locally (not mandatory to do).
# Note:
During local testing in Developer Tools, I didn't come across any identified of unnecessary storage pf personal data or transmission of quiz answers. Also, all 18 external requests were identified Bootstrap resources.
## Test Evidence
Sec-0301: <img width="940" height="214" alt="image" src="https://github.com/user-attachments/assets/0aef65c7-96f9-4e34-9704-f1bd97d06cc0" />
Sec-03-02: <img width="940" height="291" alt="image" src="https://github.com/user-attachments/assets/81756b2f-881e-414e-81c7-e57642d20b34" />
Sec-03-03: <img width="939" height="243" alt="image" src="https://github.com/user-attachments/assets/3dcf1bd9-054b-4c2a-90c7-34fd54091994" />
Sec-03-04: <img width="940" height="418" alt="image" src="https://github.com/user-attachments/assets/0ba3cf1a-9115-4803-a17d-a5779758f86d" />
Sec-03-05: <img width="940" height="334" alt="image" src="https://github.com/user-attachments/assets/7d32f19b-b535-4f9a-af6a-4470632712d7" />
Sec-03-06: <img width="940" height="363" alt="image" src="https://github.com/user-attachments/assets/1750c2cc-a684-42d6-9d15-0e79fd380dd6" />
Sec-03-07: <img width="940" height="489" alt="image" src="https://github.com/user-attachments/assets/2db4baae-e8e4-43a6-a835-16e6b545a618" />

## SEC-04 HTTPS Security

Date: 15/12/2026
Role: Cyber Security Consultant
Environment: Deployed site (Vercel) – https://phishwise-chi.vercel.app
Browser: Google Chrome

Expected result: Working HTTPS and directing to HTTPS

### Actual Result for the Testing
When I opened the site, the browser's security panel said "Connection is secure," which means any information sent to the site stays private. To check whether HTTPS is working, I typed the address with http:// and found that the browser automatically moved me to the https:// version. DevTools explained why the first request, to http://phishwise-chi.vercel.app/, returned a 307 Internal Redirect with a Location header pointing to https://phishwise-chi.vercel.app/ and a non-authoritative reason of HSTS. This shows that the browser upgraded the connection itself, without ever sending an insecure request to the server, because the site uses HTTP Strict Transport Security. HSTS tells the browser to connect only over HTTPS, so users who type "http" or click an old http link are still sent to the secure version. This confirms that HTTPS is working on the site, which matches the expected result.

| Test | Result |
|---|---|
| Open site with https:// | Connection is secure |
| Type http:// in address bar | Redirected to https:// |
| DevTools Network – first request | 307 Internal Redirect, Location: https://phishwise-chi.vercel.app/ |
| Redirect reason | HSTS |

### Status
Pass

### Recommendation
No action required

### Retesting
Not required

### Evidence
<img width="953" height="470" alt="image" src="https://github.com/user-attachments/assets/e5155b95-c50a-4af5-aa37-6a89bdbf7aba" />

<img width="1568" height="779" alt="image" src="https://github.com/user-attachments/assets/747bc777-9a12-42ca-89d8-03e18102ff65" />

<img width="940" height="490" alt="image" src="https://github.com/user-attachments/assets/f3098299-4353-4cf7-98de-5640e245cedf" />

<img width="921" height="379" alt="image" src="https://github.com/user-attachments/assets/c6a6d3fb-2861-45ce-a13a-5b9ef55ce10f" />

<img width="940" height="466" alt="image" src="https://github.com/user-attachments/assets/acc19d50-0bd7-4da6-a862-d2ff7a89bcc1" />





## SEC-05 Third-Party Libraries

Date: 12/12/2026
Role: Cyber Security Consultant
Environment: Localhost (VS Code, main branch)
Browser: Google Chrome

### Files tested
act_of_urgency_disguise.html
faq.html
landingPage.html
learn.html
phishing_emails.html
quiz.html
suspiciousLinks.html

Expected result: All libraries are from trusted sources

### Actual Result for the Testing
Actual Result

All 7 pages load Bootstrap from jsDelivr over HTTPS.
The Bootstrap versions do not match. The CSS uses version 5.3.9 on all 7 pages, but the JS uses version 5.3.8 on all 7 pages.
Snyk lists version 5.3.9 as the latest release, with no known security issues and a health score of 95/100.
None of the Bootstrap links have an integrity attribute, so there is no Subresource Integrity (SRI) check.

Recommendation

Developer to update the Bootstrap JS from version 5.3.8 to version 5.3.9 on all 7 pages, so it matches the CSS.
Developer to add integrity attributes to all Bootstrap links.

Retesting

After the developers update the pages, all 7 pages to confirm that the CSS and JS both use version 5.3.9 and that every Bootstrap link has an integrity attribute.
### Status
Pass with recommendations

### Recommendation
Recommendation

Changes required:

Change the Bootstrap JS link on all 7 pages from version 5.3.8 to version 5.3.9, so that the JS and CSS use the same version.
Add an integrity attribute (SRI) to every Bootstrap link. jsDelivr publishes the hash for each file, so developers can copy it from there.

Responsible: Developer (Mathew / Clinton)

Priority: Medium. No vulnerabilities are currently known, but both changes follow best practice. SRI also means visitors' browsers will refuse a Bootstrap file that has been altered on the CDN.

### Retesting
Retesting will be completed after the developers update the links. All files will be searched for bootstrap@ again to confirm that the Bootstrap JS uses version 5.3.9 on all 7 pages and that every Bootstrap link has an integrity attribute. If both checks pass, the status will be changed to Pass and a screenshot of the new search results will be added as evidence.

### Evidence
Sec-05-01<img width="959" height="413" alt="image" src="https://github.com/user-attachments/assets/f07904ce-20e6-4130-933c-65a03cba801f" />
<img width="959" height="465" alt="image" src="https://github.com/user-attachments/assets/8241b279-dab1-4ac3-b90a-f2ef8d701dc4" />

### Retest on final deployed site

I checked the page source of the live site to confirm that the earlier issues had been fixed. There are no longer any Bootstrap or other CDN links, and all scripts and stylesheets now load from the site's own server. This means the earlier issues no longer apply, so this test is a full pass.


## SEC-06 Quiz Security and Error Handling

Date: 13/12/2026
Role: Cyber Security Consultant
Environment: Localhost 
Browser: Microsoft Edge

### File tested
quiz.html

Expected result: Unexpected interaction does not cause unsafe behaviour

### Actual Result for the Testing
I opened the quiz HTML file in my browser and opened the developer console so I could watch for errors while I tested.

First I checked what happens if you double-click things. When I double-clicked an answer, the feedback only showed once and the score didn't count it twice. When I double-clicked the Next Question button, it went to the next question and didn't skip one, so only one click was registered.

Next I pressed F5 to refresh in the middle of the quiz. The quiz restarted cleanly from the beginning with nothing left over from before.

Then I pressed the browser's Back button partway through. Because it's a local file, it took me out of the page to File Explorer. When I opened the quiz again, it started fresh.

The console showed no errors at any point during testing and stayed on "No issues" the whole time.

Overall, the quiz handled double-clicks, refreshing and the Back button without breaking, and every result matched what I expected.
| Test | Result |
|---|---|
| Double-click an answer button | Feedback shown once, no double count |
| Double-click Next Question | Moved to next question, no skip |
| Refresh (F5) mid-quiz | Quiz restarted cleanly |
| Back button mid-quiz | Left page; quiz restarted on return |
| Browser console | No errors |

### Status
Pass

### Recommendation
No actions required. All the quiz tests passeed

### Retesting
Resets if quiz code changes 

### Evidence
<img width="940" height="434" alt="image" src="https://github.com/user-attachments/assets/257ae458-b034-49ba-8b3e-481674156788" />
<img width="959" height="444" alt="image" src="https://github.com/user-attachments/assets/d2c50ed0-9d12-4222-a5cf-d07c3dab6bec" />
