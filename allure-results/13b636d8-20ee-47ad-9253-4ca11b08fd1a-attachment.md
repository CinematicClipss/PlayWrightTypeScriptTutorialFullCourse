# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter06\01_POST_API_Request_Static.spec.ts >> Create POST API Request using static file in playwright & typescript
- Location: tests\Chapter06\01_POST_API_Request_Static.spec.ts:9:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Harsh"
Received: "{{Harsh}}"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import postAPIRequest from '../../test-data/api_requests/POST_API_Request.json';
  3  | 
  4  | test.use({
  5  |     baseURL:process.env.BASE_API_URL,
  6  | })
  7  | 
  8  | 
  9  | test('Create POST API Request using static file in playwright & typescript', async ({ request }) => {
  10 | 
  11 |     // Create POST API Request
  12 |     const postAPIResponse = await request.post(`/booking`, {data : postAPIRequest});
  13 | 
  14 |     // Print JSON API Response
  15 |     const jsonPOSTAPIResponse = await postAPIResponse.json();
  16 |     console.log('POST API Response : '+JSON.stringify(jsonPOSTAPIResponse,null,2));
  17 | 
  18 | 
  19 |     // Validating API Response
  20 |     expect (postAPIResponse.status()).toBe(200);
  21 |     expect (postAPIResponse.statusText()).toBe('OK');
  22 |     expect (postAPIResponse.headers()['content-type']).toContain('application/json');
  23 | 
  24 | 
  25 |     // Validate property/key names
  26 |     expect (jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
  27 |     expect (jsonPOSTAPIResponse.booking).toHaveProperty('lastname');
  28 | 
  29 |     expect (jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
  30 |     expect (jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');
  31 |   
  32 | 
  33 |     // Validate API Response body
  34 |     expect (jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
> 35 |     expect (jsonPOSTAPIResponse.booking.firstname).toBe('Harsh');
     |                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  36 |     expect (jsonPOSTAPIResponse.booking.lastname).toBe('Mhatre');
  37 | });
```