import {test,expect,Locator} from '@playwright/test';
test ('verify the error message in wingify',async ({page})=>{
    await page.goto("https://app.wingify.com/#/login");
    
    let userInput: Locator =page.locator("#login-username");
    await userInput.fill("abc@gmail.com");
    
    let passwordInput: Locator =page.locator("#login-password");
    await passwordInput.fill("123");
    
    let signInInput:Locator = page.locator("#js-login-btn");
    await signInInput.click();

    await page.waitForTimeout(4000);

    let notificationMsg  =  page.locator("#js-notification-box-msg");
    let notificationMsgText = await notificationMsg.innerText();
    console.log("Notification Message is : ",notificationMsgText);
  
   // await expect(notificationMsg).toBeVisible();

   // await page.pause();

});