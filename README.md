# **To use the system:**
1. Clone the repository
2. Locate the folder in file explorer
3. Double click index.html or choose to open in browser
4. Have fun!
# Application Functionality
## Top Bar & 3-Tab Navigation 
•    SOS (Top Left): Opens the Emergency Mode overlay in one tap from anywhere in 
the app. 
• Battery Pill (87%): Displays simulated device battery status alongside 
emergency/location features. 
• Cloud Icon (Top Right): Calls downloadCurrentOfflinePack(), switching the app 
into offline mode, showing the green indicator dot and offline banner, and logging the 
download. 
• Blue Profile Icon (Top Right): Opens the Profile Settings modal overlay containing 
personal info, emergency contacts, the PIN-locked vault, the moderator queue, and the 
system/audit log. 
• Public Forum | Home | Location Tabs: Switches between the Community Board, 
the Home scam/search view, and Location Services (map + safe havens). 
### Home Screen 
• Country Title (WELCOME TO ITALY!): Displays the active region banner. Triple
tapping it within 800 ms triggers a Discreet SOS log entry with zero sound, vibration, or 
popup on screen.  
• Ask / Search Bar: Matches keywords like "passport" or "taxi" against 
SEED_DATA.scenarios to display a step-by-step guidance card, or shows a fallback if 
unmatched.  
• Start 10s / I'm Safe: Starts a 10-second countdown timer (standing in for the 5
minute to 24-hour range in your test plan). If it hits 00:00, it logs and alerts a simulated 
check-in expiration; tapping I'm Safe cancels it early.  
• Tools: Opens the Safety Tools modal for temporary 1-hour location sharing (and 
immediate revocation) plus the offline phrasebook.  
### Location Screen 
• Go / City Search & Country Pills (Rome, Barcelona, Geneva): Pans the map and 
updates scams, safe havens, emergency numbers, and community posts for that region. 
• Download Map Pack: Caches the active region's offline pack and toggles offline mode 
just like the top cloud icon. 
### Public Forum Screen 
• + Submit Report → Post for Review: Opens the report form, saves a new report 
with status: "Pending" (and strips identity metadata when Submit anonymously is 
checked), and adds it to the moderator queue rather than publishing immediately. 
## Profile Settings Modal 
• Reveal / Mask: Toggles between masked (***** ******) and revealed (Elena 
Rostova) display name. 
• Add Contact +: Prompts for a contact name and phone number and appends a new 
trusted contact card to the list. 
• Unlock Vault / Lock: Checks PIN 1234 to reveal the sample encrypted document 
(passport_sample.pdf) and logs the unlock event. 
• Approve / Reject (Moderator Queue): Updates a pending report's status, writes an 
entry to the system/audit log, and—if approved—publishes the report onto the 
Community Board. 
## Emergency Mode Modal 
• CALL <number> NOW: Invokes the simulated mock dialer for the current region's 
general emergency number (such as 112) without placing a real phone call.  
• Send SOS (3s Cancel Countdown): Counts down 3 seconds before logging a 
simulated SOS broadcast containing the active region's coordinates and battery 
percentage. 
