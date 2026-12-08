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
- generic [ref=f8e2]:
  - banner [ref=f8e4]:
    - generic [ref=f8e6]:
      - generic [ref=f8e7]:
        - button "Guide" [ref=f8e9] [cursor=pointer]
        - generic [ref=f8e13]:
          - link "YouTube Home" [ref=f8e14] [cursor=pointer]:
            - /url: /
          - generic [ref=f8e20]: IN
        - button "Skip navigation" [ref=f8e24] [cursor=pointer]
      - generic [ref=f8e28]:
        - search [ref=f8e29]:
          - generic [ref=f8e31]:
            - generic [ref=f8e32]:
              - combobox "Search" [ref=f8e34]: JavaScript by Testers Talk
              - button "Clear search query" [ref=f8e36] [cursor=pointer]
            - button "Search" [ref=f8e43] [cursor=pointer]
        - generic [ref=f8e48]:
          - button "Search with your voice" [ref=f8e50] [cursor=pointer]
          - tooltip "tooltip"
      - generic [ref=f8e55]:
        - button "Settings" [ref=f8e60] [cursor=pointer]
        - link "Sign in" [ref=f8e66] [cursor=pointer]:
          - /url: https://accounts.google.com/ServiceLogin?service=youtube&uilel=3&passive=true&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26app%3Ddesktop%26hl%3Den%26next%3D%252Fresults%253Fsearch_query%253DJavaScript%252Bby%252BTesters%252BTalk&hl=en&ec=65620
  - generic [ref=f8e70]:
    - main [ref=f8e71]:
      - generic [ref=f8e74]:
        - generic [ref=f8e77]:
          - generic [aria-hidden] [ref=f8e80] [cursor=pointer]
          - complementary [ref=f8e81]:
            - generic "YouTube Video Player" [active] [ref=f8e84]:
              - generic [ref=f8e86]:
                - slider "Seek slider" [ref=f8e88] [cursor=pointer]
                - generic [ref=f8e97]:
                  - generic [ref=f8e98]:
                    - button "Pause (k)" [ref=f8e99] [cursor=pointer]
                    - generic [ref=f8e100]:
                      - button "Mute (m)" [ref=f8e102] [cursor=pointer]
                      - slider "Volume":
                        - generic [ref=f8e103] [cursor=pointer]
                    - button "0 Minutes 0 Seconds of 4 Hours 30 Minutes 58 Seconds" [ref=f8e106] [cursor=pointer]: 0:00 / 4:30:58
                  - generic [ref=f8e107]:
                    - generic [ref=f8e108]:
                      - button "Subtitles/closed captions unavailable" [ref=f8e109] [cursor=pointer]
                      - button "Settings" [ref=f8e111] [cursor=pointer]
                    - generic [ref=f8e112]:
                      - button "Theater mode (t)" [ref=f8e113] [cursor=pointer]
                      - button "Full screen (f)" [ref=f8e114] [cursor=pointer]
        - generic: •
    - text: · · · • ·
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