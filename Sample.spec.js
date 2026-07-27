import {test} from '@playwright/test'

test("Login" , async({page})=>{
    await page.goto("https://www.exmaple.com")

    const emailInput = await page.locator("#email")

    const passInput = await page.locator("#pass")

    await passInput.fill("Karan@123")

     await emailInput.fill("Karan@gmail.com")
})