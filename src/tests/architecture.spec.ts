/* Browser      (chromium, firefox, webkit)
   │
   ├── BrowserContext 1  ( context.newPage(), .cookies(), .storageState() )
   │      │
   │      ├── Page 1   useful for applications that open new tabs/windows
   │      └── Page 2   ( goto() , locator(), click())
   │
   └── BrowserContext 2
          │
          └── Page 1
                ↓
            Locator  this is lazy. supports auto waiting and resolves when PW performs action/assertion
                ↓
            Element   dont prefer ElementHandle which is direct DOM element manipulating. instead use Locator  
            
            PW tests distributes across worker processes. Each test gets isolated browser context state, which helps prevent tests from interfering with each other*/

import { chromium } from "@playwright/test";

const browser = new chromium.launch();// usually we dont create it. PW Test Runner manages it 

await button.click({force: true}); // this is dangerous because PW bypasses certain actionalbility checks. dont use to fix flaky tests
await button.click(); // auto waits until button in actionable or timeout
await expect(button).tobeVisible(); // assertion retries until it passes or timeout