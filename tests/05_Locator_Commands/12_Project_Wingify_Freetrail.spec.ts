import {test,expect,Locator} from '@playwright/test';
test ('verify the error message in the free trail page ofwingify',async ({page})=>{
    await page.goto("https://wingify.com/free-trial/");
    
    let userInput: Locator =page.locator("#free-trial-step1-email");
    await userInput.fill("abc");
    
    let FirstCheckBoxInput: Locator =page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await FirstCheckBoxInput.check();

    let SecondCheckBoxInput: Locator =page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await SecondCheckBoxInput.check();
    
    let SubmitButton:Locator = page.getByRole('button', { name: 'Create a Free Trial Account                    ' });
    await SubmitButton.click();
    await page.waitForTimeout(4000);

    let error_Msg  =  page.locator(".invalid-reason").first();
    await expect(error_Msg).toContainText("The email address you entered is incorrect.");

  
  

});