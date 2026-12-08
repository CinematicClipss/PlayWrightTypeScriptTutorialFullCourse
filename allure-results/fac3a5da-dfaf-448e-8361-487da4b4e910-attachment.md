# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\02_DataDrivenTestingUsingJSON.spec.ts >> Data Driven Testing Using JSON file in playwright : JavaScript by Testers Talk
- Location: tests\Chapter05\02_DataDrivenTestingUsingJSON.spec.ts:23:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: 'JavaScript by Testers Talk' })
Expected: visible
Error: strict mode violation: getByRole('link', { name: 'JavaScript by Testers Talk' }) resolved to 3 elements:
    1) <a class="ytLockupMetadataViewModelTitle" href="/watch?v=ACUMZ3OkExQ&list=PLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB">…</a> aka getByRole('link', { name: 'JavaScript by Testers Talk☑️', exact: true })
    2) <a class="ytLockupMetadataViewModelTitle" href="/watch?v=2poXBtifpzA&list=PLUeDIlio4THFSOUcVo_Cfam8I_IO483mV">…</a> aka getByRole('link', { name: 'Playwright JavaScript by' })
    3) <a class="ytLockupMetadataViewModelTitle" href="/watch?v=2poXBtifpzA&list=PLUeDIlio4THHdUG8ygn-qzvc2XQpI3qzi">…</a> aka getByRole('link', { name: 'Playwright with JavaScript by' })

Call log:
  - Expect "toBeVisible" getByRole('link', { name: 'JavaScript by Testers Talk' }) with timeout 10000ms
  - waiting for getByRole('link', { name: 'JavaScript by Testers Talk' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e4]:
    - generic [ref=e6]:
      - generic [ref=e7]:
        - button "Guide" [ref=e9] [cursor=pointer]
        - generic [ref=e13]:
          - link "YouTube Home" [ref=e14] [cursor=pointer]:
            - /url: /
          - generic [ref=e20]: IN
        - button "Skip navigation" [ref=e24] [cursor=pointer]
      - generic [ref=e28]:
        - search [ref=e29]:
          - generic [ref=e31]:
            - generic [ref=e32]:
              - combobox "Search" [ref=e34]: JavaScript by Testers Talk
              - button "Clear search query" [ref=e36] [cursor=pointer]
            - button "Search" [ref=e43] [cursor=pointer]
        - generic [ref=e48]:
          - button "Search with your voice" [ref=e50] [cursor=pointer]
          - tooltip "tooltip"
      - generic [ref=e55]:
        - button "Settings" [ref=e60] [cursor=pointer]
        - link "Sign in" [ref=e66] [cursor=pointer]:
          - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3D%252Fwatch%253Fv%253DACUMZ3OkExQ%2526list%253DPLUeDIlio4THFLrS29tJnP9yz-QKhn4mdB&hl=en&ec=65620
  - generic [ref=e70]:
    - main [ref=e71]:
      - generic [ref=e74]:
        - generic [ref=e77]:
          - generic [aria-hidden] [ref=e80] [cursor=pointer]
          - complementary [ref=e81]:
            - generic "YouTube Video Player" [active] [ref=e84]:
              - button [ref=e88] [cursor=pointer]:
                - img "Channel watermark" [ref=e89]
              - generic [ref=e92]:
                - slider "Seek slider" [ref=e94] [cursor=pointer]
                - generic [ref=e104]:
                  - generic [ref=e105]:
                    - button "Pause (k)" [ref=e106] [cursor=pointer]
                    - button "Previous (SHIFT+p)" [ref=e107] [cursor=pointer]
                    - button "Next (SHIFT+n)" [ref=e108] [cursor=pointer]
                    - generic [ref=e109]:
                      - button "Mute (m)" [ref=e111] [cursor=pointer]
                      - slider "Volume":
                        - generic [ref=e112] [cursor=pointer]
                    - button "0 Minutes 0 Seconds of 4 Hours 30 Minutes 58 Seconds" [ref=e115] [cursor=pointer]: 0:00 / 4:30:58
                  - generic [ref=e116]:
                    - generic [ref=e117]:
                      - button "Subtitles/closed captions unavailable" [pressed] [ref=e118] [cursor=pointer]
                      - button "Settings" [ref=e120] [cursor=pointer]
                    - generic [ref=e121]:
                      - button "Theater mode (t)" [ref=e122] [cursor=pointer]
                      - button "Full screen (f)" [ref=e123] [cursor=pointer]
        - generic: •
    - text: · · · •
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import testData from '../../test-data/qa/testdata.json'
  3  | 
  4  | type TestData = {
  5  |     TestDataSet1:{
  6  |         Skill1 : String,
  7  |         Skill2 : String
  8  |     },
  9  |     TestDataSet2:{
  10 |         Skill1 : String,
  11 |         Skill2 : String
  12 |     },
  13 | 
  14 | }
  15 | 
  16 | const typedTestData = testData as TestData;
  17 | 
  18 | for (const dataSetName in typedTestData) {
  19 |     
  20 |     const skill = typedTestData[dataSetName as keyof TestData];
  21 | 
  22 | 
  23 |     test(`Data Driven Testing Using JSON file in playwright : ${skill.Skill1}`, async ({ page }) => {
  24 |   await page.goto(`${process.env.YOUTUBE_URL}`);
  25 |   await page.getByRole('combobox', { name: 'Search' }).click();
  26 |   await page.getByRole('combobox', { name: 'Search' }).fill(skill.Skill1);
  27 |   await page.getByRole('combobox', { name: 'Search' }).press('Enter');
  28 |   await page.getByRole('link', { name: skill.Skill1 }).click();
> 29 |   await expect(page.getByRole('link', { name: skill.Skill1 })).toBeVisible();
     |                                                                ^ Error: expect(locator).toBeVisible() failed
  30 | });
  31 |     
  32 | }
  33 | 
  34 | 
```