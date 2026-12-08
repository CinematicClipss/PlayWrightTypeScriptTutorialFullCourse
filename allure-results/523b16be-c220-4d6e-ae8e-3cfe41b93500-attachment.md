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

Expected: 20
Received: 200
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
  11 |     const postAPIResponse = await request.post(`/booking`, {data : postAPIRequest});
  12 | 
  13 |     const jsonPOSTAPIResponse = await postAPIResponse.json();
  14 |     console.log('POST API Response : '+JSON.stringify(jsonPOSTAPIResponse,null,2));
  15 | 
  16 | 
> 17 |     expect (postAPIResponse.status()).toBe(20);
     |                                       ^ Error: expect(received).toBe(expected) // Object.is equality
  18 |     expect (postAPIResponse.statusText()).toBe('OK');
  19 |     expect (postAPIResponse.headers()['content-type']).toContain('application/json');
  20 |   
  21 | });
```