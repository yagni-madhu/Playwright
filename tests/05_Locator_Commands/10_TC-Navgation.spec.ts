import{test, expect}from'@playwright/test';
test('verify the page loaded',async({page})=>{await page.goto(
    "https://app.thetestingacademy.com/playwright/multiple_element_filter",
    {
        timeout: 60000,
        waitUntil: "load",
        referer: "https://google.com",
    }
)
});
