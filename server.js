console.log("NEW SERVER FILE LOADED");

const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.get("/test", (req, res) => {

  const requirement = req.query.requirement;

  const type = req.query.type;

  let responseText = "";

  if (type === "manual") {

    responseText = `
Manual Test Cases For:
${requirement}

------------------------------------------------

Test Case 1:
Verify page loads successfully

Test Case 2:
Verify valid user inputs work correctly

Test Case 3:
Verify invalid inputs show proper error messages

Test Case 4:
Verify mandatory fields validation

Test Case 5:
Verify submit button functionality

Test Case 6:
Verify system behavior on refresh

Test Case 7:
Verify mobile responsiveness

Test Case 8:
Verify browser compatibility

Expected Result:
Application should work correctly without errors.
`;

  } else if (type === "bug") {

    responseText = `
Possible Bug Scenarios For:
${requirement}

------------------------------------------------

1. Application crashes on empty input

2. Incorrect validation messages displayed

3. Slow page loading issue

4. UI breaks on mobile devices

5. Duplicate submissions possible

6. Session timeout not handled

7. Broken navigation links

8. Data loss after refresh

9. Incorrect API response handling

10. Browser compatibility issues
`;

  } else if (type === "api") {

    responseText = `
API Test Cases For:
${requirement}

1. Verify status code 200
2. Verify response schema
3. Verify unauthorized access
4. Verify timeout handling
`;

  } else {

    responseText = `
Playwright Script For:
${requirement}

import { test, expect } from '@playwright/test';

test('Generated Test', async ({ page }) => {

  await page.goto('https://example.com');

});
`;
  }

  res.send(responseText);

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});