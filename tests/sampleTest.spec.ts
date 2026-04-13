import {test,expect} from '@playwright/test';

test.describe('Login Test' , () => {

    test('Valid login', async ({page}) =>{

        await page.goto('https://www.kapruka.com/');

        await page.locator('#search-input').fill('flowers');

        await page.locator('#search-input').press('Enter');

        await page.waitForTimeout(5000);

        await expect(page.locator('h1')).toHaveText('Flowers Online in Sri Lanka | Kapruka Delivery Shop');

        await page.waitForTimeout(5000);

        await page.getByTitle('Shop For Plants').click();

        await page.waitForTimeout(5000);

        //False Assertion verification
        await expect(page.locator('h1')).not.toHaveText('Flowers Online in Sri Lanka | Kapruka Delivery Shop');

        await page.waitForTimeout(5000);

        await page.locator('//a[@aria-label="Login to Your Account"]').click();

        await page.waitForTimeout(3000);

        await expect(page.locator('h1')).toHaveText('Your Shopping Account');   
        
        await page.getByRole('textbox',{name: 'email'}).fill('potdarsurbhi7@gmail.com')
       
        await page.getByRole('textbox',{name:'password'}).fill('Password@123');

        await page.getByRole('button', {name:'Login'}).click();

        await expect(page.locator('h1')).toContainText('👤Surbhi Potdar');

    });


    // test('InValid login', async ({page}) =>{

    //     await page.getByRole('img', {name:'Account Icon'}).dblclick();


    // });

    });