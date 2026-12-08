# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\05_PageObjectModel_Test.spec.ts >> Page Object Model Test in Playwright
- Location: tests\Chapter05\05_PageObjectModel_Test.spec.ts:6:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey |#harshmhatrevlogs #kerala #travelvlog #explore"
Received: "KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey | #harshmhatrevlogs #kerala #travelvlog #explore - YouTube"
Timeout:  10000ms

Call log:
  - Expect "toHaveTitle" with timeout 10000ms
    - locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
    - unexpected value "KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey | - YouTube"
    4 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
      - unexpected value "YouTube"
    14 × locator resolved to <html lang="en" typography="" system-icons="" darker-dark-theme="" color-version="v2_0" typography-spacing="" darker-dark-theme-deprecate="">…</html>
       - unexpected value "KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey | #harshmhatrevlogs #kerala #travelvlog #explore - YouTube"

```

```yaml
- banner:
  - button "Guide"
  - link "YouTube Home":
    - /url: /
  - text: IN
  - button "Skip navigation"
  - search:
    - combobox "Search": KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey |
    - button "Clear search query"
    - button "Search"
  - button "Search with your voice"
  - tooltip "tooltip"
  - button "Settings"
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3D%252Fwatch%253Fv%253DNTj1z-I2XSU%2526pp%253DygVNS0VSQUxB8J-MtCAoUGFydC0xKSB8IOCkquCkqOCkteClh-CksiDgpKTgpYcg4KSV4KWH4KSw4KSzIOClpCBUcmFpbiBKb3VybmV5IHw%25253D&hl=en&ec=65620
- main:
  - complementary:
    - slider "Seek slider"
    - slider "Click or scroll the panel for the precise seeking."
    - button "Pause (k)":
      - img
    - button "Mute (m)":
      - img
    - slider "Volume"
    - button "0 Minutes 2 Seconds of 8 Minutes 9 Seconds": 0:02 / 8:09
    - button "In this video":
      - text: In this video
      - img
    - button "Autoplay is on"
    - button "Subtitles/closed captions (c)" [pressed]:
      - img
    - button "Settings":
      - img
    - button "Theater mode (t)":
      - img
    - button "Full screen (f)":
      - img
  - 'heading "KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey | #harshmhatrevlogs #kerala #travelvlog #explore" [level=1]':
    - text: KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey |
    - link "#harshmhatrevlogs":
      - /url: /hashtag/harshmhatrevlogs
    - link "#kerala":
      - /url: /hashtag/kerala
    - link "#travelvlog":
      - /url: /hashtag/travelvlog
    - link "#explore":
      - /url: /hashtag/explore
  - link "Harsh Mhatre Vlogs":
    - /url: /@harshmhatrevlogs
    - img "Harsh Mhatre Vlogs"
  - link "Harsh Mhatre Vlogs":
    - /url: /@harshmhatrevlogs
  - text: 1.19K subscribers
  - button "Subscribe to Harsh Mhatre Vlogs.": Subscribe
  - button "like this video along with 113 other people": "113"
  - button "Dislike this video"
  - button "Share"
  - button [disabled]
  - tooltip "tooltip"
  - button "Save to playlist"
  - button "More actions"
  - text: 845 views 3y ago
  - tooltip "tooltip"
  - text: KERALA🌴 (Part-1) | पनवेल ते केरळ । Train Journey |
  - link "#harshmhatrevlogs":
    - /url: /hashtag/harshmhatrevlogs
  - link "#kerala":
    - /url: /hashtag/kerala
  - link "#travelvlog":
    - /url: /hashtag/travelvlog
  - link "#explore":
    - /url: /hashtag/explore
  - text: . . …
  - button "more"
  - heading "Comments" [level=2]
  - 'heading "KERALA🌴 (Part-2) | Exploring Marine Drive (Kochi) & Local Light Market✨| #harshmhatrevlogs #kochi 7 minutes, 54 seconds" [level=3]':
    - 'link "KERALA🌴 (Part-2) | Exploring Marine Drive (Kochi) & Local Light Market✨| #harshmhatrevlogs #kochi 7 minutes, 54 seconds"':
      - /url: /watch?v=wp8bz1YHhgM
      - text: "KERALA🌴 (Part-2) | Exploring Marine Drive (Kochi) & Local Light Market✨| #harshmhatrevlogs #kochi"
  - group: Harsh Mhatre Vlogs
  - group: 446 3y ago
  - button "More actions"
  - heading "Mumbai to Kerala By Train Journey 🚆| God’s won Country🌴🌿 24 minutes" [level=3]:
    - link "Mumbai to Kerala By Train Journey 🚆| God’s won Country🌴🌿 24 minutes":
      - /url: /watch?v=-8Rrlw9ipYY&pp=0gcJCRAIAYcqIYzv
      - text: Mumbai to Kerala By Train Journey 🚆| God’s won Country🌴🌿
  - group: MH Yatri 96
  - group: 23K 1y ago
  - button "More actions"
  - heading "23 November Dainik Bhaskar news analysis Adani group defence recruitment tested in Pokhara 9 minutes, 41 seconds" [level=3]:
    - link "23 November Dainik Bhaskar news analysis Adani group defence recruitment tested in Pokhara 9 minutes, 41 seconds":
      - /url: /watch?v=gSbYze1vuSE&pp=ugUHEgVlbi1VUw%3D%3D
      - text: 23 November Dainik Bhaskar news analysis Adani group defence recruitment tested in Pokhara
  - group: PICTORIAL IAS & RAS
  - group: 3 1h ago
  - group: Auto-dubbed
  - button "More actions"
  - heading "Panvel to Kochi Train Journey 🚆 | Welcome to Kerala ❤️ | Full Travel Vlog @marathimumbaikervlog 25 minutes" [level=3]:
    - link "Panvel to Kochi Train Journey 🚆 | Welcome to Kerala ❤️ | Full Travel Vlog @marathimumbaikervlog 25 minutes":
      - /url: /watch?v=TQCaU0fXYzU
      - text: Panvel to Kochi Train Journey 🚆 | Welcome to Kerala ❤️ | Full Travel Vlog @marathimumbaikervlog
  - group: Marathi Mumbaiker vlog
  - group: 1.8K 1mo ago
  - button "More actions"
  - 'heading "KERALA🌴 (part-4) | explore MUNNAR✨| #harshmhatrevlogs #munnar #marathitravelvlog #vlogger #explore 14 minutes, 24 seconds" [level=3]':
    - 'link "KERALA🌴 (part-4) | explore MUNNAR✨| #harshmhatrevlogs #munnar #marathitravelvlog #vlogger #explore 14 minutes, 24 seconds"':
      - /url: /watch?v=hOtRrdfffAU&pp=0gcJCRAIAYcqIYzv
      - text: "KERALA🌴 (part-4) | explore MUNNAR✨| #harshmhatrevlogs #munnar #marathitravelvlog #vlogger #explore"
  - group: Harsh Mhatre Vlogs
  - group: 366 3y ago
  - button "More actions"
  - heading "NAGERCOIL EXPRESS GENERAL COACH me Journey from KSR Bengaluru to NAGERCOIL | Discovered X Captured🇮🇳 23 minutes" [level=3]:
    - link "NAGERCOIL EXPRESS GENERAL COACH me Journey from KSR Bengaluru to NAGERCOIL | Discovered X Captured🇮🇳 23 minutes":
      - /url: /watch?v=E9uiY_iplK8
      - text: NAGERCOIL EXPRESS GENERAL COACH me Journey from KSR Bengaluru to NAGERCOIL | Discovered X Captured🇮🇳
  - group: Seasonal Safari
  - group: 3.7K 4y ago
  - button "More actions"
  - 'heading "Expectation Vs Reality : Alleppey houseboat review |Reality of Alleppey houseboat |Unspoken truth 9 minutes, 2 seconds" [level=3]':
    - 'link "Expectation Vs Reality : Alleppey houseboat review |Reality of Alleppey houseboat |Unspoken truth 9 minutes, 2 seconds"':
      - /url: /watch?v=cdmsfUJgnWU
      - text: "Expectation Vs Reality : Alleppey houseboat review |Reality of Alleppey houseboat |Unspoken truth"
  - group: Pratibha Chand
  - group: 134K 1y ago
  - button "More actions"
  - heading "मुंबईहून केरळला ट्रेनने निघालो! 🚆 | 26 Hours Journey | Kerala EP. 1 17 minutes" [level=3]:
    - link "मुंबईहून केरळला ट्रेनने निघालो! 🚆 | 26 Hours Journey | Kerala EP. 1 17 minutes":
      - /url: /watch?v=kKdYMQYdk94
      - text: मुंबईहून केरळला ट्रेनने निघालो! 🚆 | 26 Hours Journey | Kerala EP. 1
  - group: Sid Waje
  - group: 354 3mo ago
  - button "More actions"
  - heading "🥳INDIA'S FIRST VANDE METRO Train Travel From AHMEDABAD to BHUJI |Michael Raj 19 minutes" [level=3]:
    - link "🥳INDIA'S FIRST VANDE METRO Train Travel From AHMEDABAD to BHUJI |Michael Raj 19 minutes":
      - /url: /watch?v=lxqyLXNfWm0&pp=0gcJCRAIAYcqIYzv
      - text: 🥳INDIA'S FIRST VANDE METRO Train Travel From AHMEDABAD to BHUJI |Michael Raj
  - group: Michael Raj
  - group: 7.3K 2y ago
  - button "More actions"
  - heading "A day at Thekkady, Kerala Episode 6| Periyar National Park, Things to do in Thekkady 32 minutes" [level=3]:
    - link "A day at Thekkady, Kerala Episode 6| Periyar National Park, Things to do in Thekkady 32 minutes":
      - /url: /watch?v=BcwkVDPJA2M
      - text: A day at Thekkady, Kerala Episode 6| Periyar National Park, Things to do in Thekkady
  - group: visa2explore
  - group: 1.5M 7y ago
  - button "More actions"
  - heading "केरळ ट्रिप | पुणे ते एर्नकुलाम रेल्वे प्रवास | pune to ernakulam travel by train | 6 minutes, 29 seconds" [level=3]:
    - link "केरळ ट्रिप | पुणे ते एर्नकुलाम रेल्वे प्रवास | pune to ernakulam travel by train | 6 minutes, 29 seconds":
      - /url: /watch?v=Z1LaZa-E94U
      - text: केरळ ट्रिप | पुणे ते एर्नकुलाम रेल्वे प्रवास | pune to ernakulam travel by train |
  - group: Dipti's house things
  - group: 2.4K 2y ago
  - button "More actions"
  - heading "How To Reach Kerala | Pune To Kerala Train Journey | BUDGET Travel Guide | Everything In One Video 17 minutes" [level=3]:
    - link "How To Reach Kerala | Pune To Kerala Train Journey | BUDGET Travel Guide | Everything In One Video 17 minutes":
      - /url: /watch?v=lhd7PIom9U8&pp=ugUHEgVlbi1VUw%3D%3D
      - text: How To Reach Kerala | Pune To Kerala Train Journey | BUDGET Travel Guide | Everything In One Video
  - group: Happiest Life by Akshat
  - group: 69K 4y ago
  - group: Auto-dubbed
  - button "More actions"
  - heading "Varkala Tourist places | Varkala Beach Kerala | Varkala Cliff | Varkala Trip plan | Varkala Guide 14 minutes, 33 seconds" [level=3]:
    - link "Varkala Tourist places | Varkala Beach Kerala | Varkala Cliff | Varkala Trip plan | Varkala Guide 14 minutes, 33 seconds":
      - /url: /watch?v=NN6oN3hQ48Y&pp=ugUHEgVlbi1JTg%3D%3D
      - text: Varkala Tourist places | Varkala Beach Kerala | Varkala Cliff | Varkala Trip plan | Varkala Guide
  - group: Sakre Cubes
  - group: 372K 1y ago
  - button "More actions"
  - heading "FORT KOCHI | Discovering the History, Food & People of Kochi 1 hour, 7 minutes" [level=3]:
    - link "FORT KOCHI | Discovering the History, Food & People of Kochi 1 hour, 7 minutes":
      - /url: /watch?v=nc9eL4pqR6w&pp=ugUEEgJlbg%3D%3D
      - text: FORT KOCHI | Discovering the History, Food & People of Kochi
  - group: Kripal Amanna and Food Lovers TV
  - group: 427K 2mo ago
  - button "More actions"
  - heading "Munnar's Beauty Will Surprise You | TOP 5 Must-Visit Spots in Kerala's Paradise | Best Locations 29 minutes" [level=3]:
    - link "Munnar's Beauty Will Surprise You | TOP 5 Must-Visit Spots in Kerala's Paradise | Best Locations 29 minutes":
      - /url: /watch?v=BORNLlknFKU
      - text: Munnar's Beauty Will Surprise You | TOP 5 Must-Visit Spots in Kerala's Paradise | Best Locations
  - group: Aniruddha Patil
  - group: 392K 1y ago
  - button "More actions"
  - heading "MUMBAI CSMT-NAGERCOIL 1st PART | MY JOURNEY IN GENERAL COACH 27 minutes" [level=3]:
    - link "MUMBAI CSMT-NAGERCOIL 1st PART | MY JOURNEY IN GENERAL COACH 27 minutes":
      - /url: /watch?v=h1x-ReqoS60
      - text: MUMBAI CSMT-NAGERCOIL 1st PART | MY JOURNEY IN GENERAL COACH
  - group: INAYAT TRAIN VLOGS
  - group: 4.1K 3y ago
  - button "More actions"
  - heading "Inside South India's floating city! (Kerala)😳 35 minutes" [level=3]:
    - link "Inside South India's floating city! (Kerala)😳 35 minutes":
      - /url: /watch?v=zNEzWUhe9r8&pp=ugUHEgVlbi1JTg%3D%3D
      - text: Inside South India's floating city! (Kerala)😳
  - group: KK Create
  - group: 4.1M 8mo ago
  - group: Dubbed
  - button "More actions"
  - heading "Best ICF Train Journey Till Now... 22668 Coimbatore - Nagercoil Overnight Train Journey. 26 minutes" [level=3]:
    - link "Best ICF Train Journey Till Now... 22668 Coimbatore - Nagercoil Overnight Train Journey. 26 minutes":
      - /url: /watch?v=wBNQVa8Sxlc
      - text: Best ICF Train Journey Till Now... 22668 Coimbatore - Nagercoil Overnight Train Journey.
  - group: Northern Vlogger
  - group: 1.6K 3y ago
  - button "More actions"
  - heading "Kerala Tour Complete Guide 2026 | Kerala Tourist Places | Kerala Trip | Kerala Tourism | Keralam 38 minutes" [level=3]:
    - link "Kerala Tour Complete Guide 2026 | Kerala Tourist Places | Kerala Trip | Kerala Tourism | Keralam 38 minutes":
      - /url: /watch?v=hzhQH28hXts
      - text: Kerala Tour Complete Guide 2026 | Kerala Tourist Places | Kerala Trip | Kerala Tourism | Keralam
  - group: Traveling Eyesight
  - group: 200K 1mo ago
  - button "More actions"
  - heading "* रात की रानी है ये ट्रेन * चेन्नई से कन्याकुमारी का सफर Nagercoil express के साथ।। 27 minutes" [level=3]:
    - link "* रात की रानी है ये ट्रेन * चेन्नई से कन्याकुमारी का सफर Nagercoil express के साथ।। 27 minutes":
      - /url: /watch?v=Vi7kZriRFww
      - text: "* रात की रानी है ये ट्रेन * चेन्नई से कन्याकुमारी का सफर Nagercoil express के साथ।।"
  - group: Aezaz alam
  - group: 1.2K 3y ago
  - button "More actions"
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | import { link } from "node:fs";
  3  | 
  4  | 
  5  | export class PlaylistPage {
  6  | 
  7  |     readonly page:Page;
  8  | 
  9  | 
  10 | 
  11 |     constructor(page:Page){
  12 |         this.page=page;
  13 | 
  14 | 
  15 |         // Elements
  16 |     
  17 | 
  18 |     }
  19 | 
  20 |     // Methods
  21 | 
  22 |     async validatePageTitle (title:string) {
> 23 |         await expect(this.page).toHaveTitle(title);
     |                                 ^ Error: expect(page).toHaveTitle(expected) failed
  24 | 
  25 |     }
  26 | 
  27 |     
  28 | }
```