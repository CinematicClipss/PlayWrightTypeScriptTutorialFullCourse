# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter06\02_POS_API_Request_Dynamic.spec.ts >> Create POST API Request using dynamic api request body in playwright & typescript
- Location: tests\Chapter06\02_POS_API_Request_Dynamic.spec.ts:11:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "2018-01-01"
Received: "2026-01-01"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { formatAPIRequest } from '../../src/utils/APIHelper';
  3  | import path from 'path';
  4  | import fs from 'fs';
  5  | 
  6  | test.use({
  7  |     baseURL:process.env.BASE_API_URL,
  8  | })
  9  | 
  10 | 
  11 | test('Create POST API Request using dynamic api request body in playwright & typescript', async ({ request }) => {
  12 | 
  13 |     // Reading json file
  14 |     const filePath = path.join(__dirname, '../../test-data/api_requests/Dynamic_POST_API_request.json');
  15 |     const jsonTemplate = fs.readFileSync(filePath, 'utf-8');
  16 | 
  17 |     const values = ['Harsh', 'Mhatre', 1000]
  18 | 
  19 |     // Updating POST API request body
  20 |     const postAPIRequest = await formatAPIRequest (jsonTemplate, values);
  21 | 
  22 |     // Create POST API Request
  23 |     const postAPIResponse = await request.post(`/booking`, {data : JSON.parse(postAPIRequest)});
  24 | 
  25 |     // Print JSON API Response
  26 |     const jsonPOSTAPIResponse = await postAPIResponse.json();
  27 |     console.log('POST API Response : '+JSON.stringify(jsonPOSTAPIResponse,null,2));
  28 | 
  29 | 
  30 |     // Validating API Response
  31 |     expect (postAPIResponse.status()).toBe(200);
  32 |     expect (postAPIResponse.statusText()).toBe('OK');
  33 |     expect (postAPIResponse.headers()['content-type']).toContain('application/json');
  34 | 
  35 | 
  36 |     // Validate property/key names
  37 |     expect (jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
  38 |     expect (jsonPOSTAPIResponse.booking).toHaveProperty('lastname');
  39 | 
  40 |     expect (jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
  41 |     expect (jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');
  42 |   
  43 | 
  44 |     // Validate API Response body
  45 |     expect (jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
  46 |     expect (jsonPOSTAPIResponse.booking.firstname).toBe('Harsh');
  47 |     expect (jsonPOSTAPIResponse.booking.lastname).toBe('Mhatre');
  48 | 
> 49 |     expect (jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe("2018-01-01");
     |                                                               ^ Error: expect(received).toBe(expected) // Object.is equality
  50 |     expect (jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2019-01-01');
  51 | 
  52 | 
  53 | 
  54 | });
```