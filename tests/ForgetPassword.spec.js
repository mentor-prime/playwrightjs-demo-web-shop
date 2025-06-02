const {test , expect } = require('@playwright/test');
const {ForgetPAssword} = require('../pages/ForgetPassword');

test.describe('Forget Password Page', ()=>{

    let forgetpage;

    test.beforeEach(async({page})=>{
        forgetpage = new ForgetPAssword(page);
        await forgetpage.navigate();
    });

    test('Forget Password Link is navigating to the page', async(page)=>{
        await forgetpage.forgetpasswordClicked();
    });

    
    test('TC_LOGIN_016: Forgot password -empty email', async(page)=>{

        await forgetpage.navigate();
        await forgetpage.forgetpasswordClicked();
        await forgetpage.assertRecoveringButtonVisible();

    });

})
