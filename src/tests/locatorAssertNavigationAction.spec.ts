import { test, expect } from '@playwright/test';


test('has title', async ({ page }) => {   
  /* page is provided by test fixture. Browser, context (Isolated browser session), and page are automatically created for each test, and cleaned up after the test finishes.
  Browser Context dont share cookies/cache, local storage, session storage, authentication state with other contexts. 
  Each test runs in a new context, so tests are isolated and can be run in parallel.

  PW can resolve/retry the locator when performing actions. It will wait for the element to be visible, enabled, and stable before performing the action.
  Navigation, assertion and action methods need await statement. PW operations that return promise

  good priority:  1. getByRole() 2. getByLabel() 3. getByPlaceholder() 4. getByText() 5. getByTestId() 6. locator() 7. XPath — last resort
  but there are exceptions such as dynamic elements - 
  if Id/label is dynamic, find stable locator such as testid instead of using id or something like page.getByText(`Welcome ${username}`)
     below are all page methods
*/

  await page.goto('https://playwright.dev/'); // 
 await page.waitForLoadState('domcontentloaded');
 
 await page.getByLabel('Password').fill('Password123');
  await page.getByLabel('Password').clear();  // clears the input field
 await page.getByRole('button', { name: 'Submit' }).click();  //<button>Submit</button>
 await page.getByRole('link', { name: 'Forgot Password?' }).click(); // roles: button textbox checkbox radio link heading combobox listbox option row cell dialog
  await page.getByText('Welcome');   // I prefer user-facing and accessibility-based locators such as getByRole, getByLabel, and getByText because they're more resilient and align with how users interact with the application."
 await page.getByLabel('Email').fill('test@gmail.com');;  // excellent for Forms <label>Email</label> <input />
await page.getByPlaceholder('Enter email').fill('test@gmail.com');;  // <input placeholder="Enter email">
await page.getByTestId('Payment successful');  // Find by visible text . Needs to be careful if the app contains duplicate texts
 await page.getByRole('dialog').getByText('Delete customer'); /// make them more specific by using getByTestId('Payment successful').getByText('Payment successful') or getByTestId('Payment successful').getByRole('button', { name: 'Payment successful' })
  await page.getByTestId('submit-button')    .click(); //<button data-testid="submit-button">    Submit</button>  This is excellent when developers intentionally provide stable test attributes. These are less likely to chagen due to sytling or layout changes.
 // This is generic locator api  
  await page.locator("#Username").fill("testuser");   // id
  await page.locator(".login-button").click();  // class
  await page.locator("input[name='email']").fill("test@gmail.com"); // attribute
  await page.locator('[data-testid="submit"]') .click(); or page.getByTestId('submit') // data attribute
  await page.locator('//button[@type="submit"]').click();  // xpath

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page).toHaveURL("https://playwright.dev/Playwright/");
  await expect(page.getByText('Welcome')).toBeVisible();

  // Chaining locators:  to find a specific element within a parent element
//   Eg: <div data-testid="customer-card">
//     <span>John Smith</span>
//     <button>Edit</button>
// </div>
// Instead of page.getByRole('button', { name: 'Edit' }) which may find multiple Edit buttons
await page
    .getByTestId('customer-card')
    .getByRole('button', { name: 'Edit' })
    .click();


// Filters for tables and lists  
// John Smith     Edit
// Mary Smith     Edit
// David Smith    Edit

await page.getByRole('row').filter({ hasText: 'John Smith'}).getByRole('button', {name: 'Edit'}).click();  // finds the row containing John Smith and clicks the Edit button within that row
//If locator matches multi
const buttons = page.getByRole('button', { name: 'Edit' });
await buttons.first().click();  // clicks the first Edit button
await buttons.last().click();
await buttons.nth(1).click();

// actions  on locators : click(), fill(), type(), Radio buttons & check boxes: check(), uncheck(), Dropdowns:  selectOption(), Mouse - hover(), dragTo(), scrollIntoViewIfNeeded(), focus(), blur(), press(), clear() etc
await page.keyboard.press('Control+A');
await page.getByLabel('Search').press('Enter');
await page.mouse.click(500, 300); await page.mouse.move(500, 300);
await page.waitforUrl('**/dashboard');  // waits for the url to match the pattern. Can use wildcards, regex, or exact match
await page.waitForSelector('#dashboard');  // waits for the element to be present in the DOM. Can use CSS selectors, text, or role-based selectors
await page.waitForTimeout(5000);  // waits for a specific amount of time (in milliseconds). Not recommended for most cases, prefer waitForSelector or waitForUrl
await page.waitForResponse('**/api/data');  // waits for a network response that matches the url pattern. Can use wildcards, regex, or exact match
await page.waitForRequest('**/api/data');  // waits for a network request that matches the url pattern. Can use wildcards, regex, or exact match
await page.waitForEvent('popup');  // waits for a new page to be opened (e.g., window.open()). Can also wait for 'download', 'console', 'dialog', 'frameattached', 'framedetached', 'framenavigated', 'load', 'popup', 'request', 'response', 'websocket' events
await page.screenshot({ path: 'screenshot.png', fullPage: true });  // takes a screenshot of the page. Can specify path, fullPage, clip, omitBackground, quality, type (png or jpeg), animations (disabled or allow), scale (css or device), and mask (array of selectors to hide)
await page.video().saveAs('video.mp4');  // saves the video recording of the page. Can specify path, quality, and size
await page.pdf({ path: 'page.pdf', format: 'A4' });  // saves the page as a PDF. Can specify path, format, width, height, margin, printBackground, scale, displayHeaderFooter, headerTemplate, footerTemplate, and preferCSSPageSize


test('get started link', async ({ page }) => {

  //Navigation methods:  page.goto('url'), page.reload(), page.goBack(), page.goForward(), page.waitForNavigation()
  await page.goto('https://playwright.dev/');

  
  // Assertions:  expect() has default retry mechanism. It will retry the assertion until it passes or the timeout is reached. This is useful for dynamic content that may take time to load or change.
  // expect(page).toHaveTitle(), expect(page).toHaveURL(), expect(locator).toBeVisible(), expect(locator).toHaveText(), expect(locator).toHaveValue(), 
  // expect(locator).toBeChecked(), expect(locator).toBeDisabled(), expect(locator).toBeEditable(), expect(locator).toBeFocused(), expect(locator).toBeHidden(), 
  // expect(locator).toBeVisible(), expect(locator).toContainText(), expect(locator).toHaveCount() etc
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page).toHaveURL("https://playwright.dev/Playwright/"); // await expect(page).toHaveURL('/dashboard/');
  await expect(locator).toHaveAttribute('data-testid','submit');
  await expect(page.getByText('Welcome')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

  if (await locator.isVisible()) { } // this is dirty. instead use 
  expect(locator).toBeVisible().then(() => { /* do something */ }).catch(() => { /* do something else */ });
  await expect(locator).toBeVisible({ timeout: 5000 }).catch(() => { /* do something else */ });

  // Hooks : with parallel workers, "once" has an important qualification—beforeAll can run once per worker rather than once globally across the entire test run.
});
