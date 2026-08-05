# Gmail Auto-Cleaner 

[![Follow](https://img.shields.io/github/followers/shehanweersing?label=Follow&style=social)](https://github.com/shehanweersing)

Hey! Welcome to my Gmail Auto-Cleaner project. 

I built this small script because my phone's Gmail app was constantly getting cluttered with spam and old promotional emails. Originally, I thought about building a custom Android app to handle it, but I quickly realized that a background app constantly checking my mail would just drain my battery. 

As a Software Engineering undergrad at SLIIT, I'm always looking for ways to automate the boring stuff efficiently. I figured out that running a lightweight Google Apps Script directly in the cloud was a much smarter, zero-maintenance solution.

##  What it does
*   **Nukes the Spam:** Automatically grabs everything in the Spam folder and throws it in the trash.
*   **Cleans up Promotions:** Sweeps through the Promotions tab and trashes anything older than 7 days (so I still have time to catch recent discount codes before they vanish).
*   **Runs while I sleep:** Uses a time-driven trigger to run completely automatically every night.

##  Tech Stack
*   JavaScript (Google Apps Script)
*   Gmail API 

##  How to Set It Up for Yourself
If you want to use this to clean up your own inbox, it only takes about 2 minutes to set up.

1. Go to [script.google.com](https://script.google.com) and sign in with your Google account.
2. Click on **New project**.
3. Delete any default code in the editor and paste in the code from `G-cleaner.js` in this repo.
4. Hit the **Save** icon.
5. Click **Run** at the top. Google will warn you that the app isn't verified—just click *Advanced* and *Go to Untitled project (unsafe)* to grant it permission to read your mail.
6. Click the **Triggers** icon (the little alarm clock on the left sidebar), and click **Add Trigger** at the bottom right.
7. Set the function to `autoCleanGmail`, select `Time-driven`, and set it to run on a `Day timer` (e.g., Midnight to 1am). 
8. Save it, and you're done!

##  Future Improvements
Right now it's super simple, but if I get some free time between assignments, I might add:
*   An option to dynamically archive specific newsletters instead of trashing them.
*   A logging system to a Google Sheet to see exactly how many emails it deletes a week. 

Feel free to fork this and tweak the code if you want to customize the cleaning rules for your own inbox! Let's connect on GitHub if you're working on cool automation projects too.
