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

