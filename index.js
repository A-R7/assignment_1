const {By, Builder, Browser,until} = require('selenium-webdriver');
require('chromedriver');

//device names 
let deviceNames= ["iPhone 12","iPhone 11","iPhone 12 Mini"];

async function selectDropdown(driver, triggerId, optionText) {
    await driver.findElement(By.id(triggerId)).click();
    let optionLocator = By.xpath(`//div[text()='${optionText}']`);
    let optionElement = await driver.wait(until.elementLocated(optionLocator), 5000);
    await optionElement.click();
}
//launching of bstack
async function runTest(){
    let driver =await new Builder().forBrowser(Browser.CHROME).build();
    try{
    await driver.get('https://bstackdemo.com/');
    let title = await driver.getTitle();
    console.log(`${title} and the window is opening successfully`);
    
    for(const device of deviceNames){
        //product path 
        let productPath=`//p[text()='${device}']/../div[@class='shelf-item__buy-btn']`;
        //wait till locate 
        let cartBtn = await driver.wait(
            until.elementLocated(By.xpath(productPath)),2000
        );
        //click it
        await cartBtn.click();
        console.log(`Added Successfully ${device} to cart`);
        await driver.sleep(1000);
    }

    
    //now check out 
    let checkoutBtn= await driver.findElement(By.css('.buy-btn'));
    /* ABS Path - > issue ye hai ismai kuch element ie(DOM CHANGE) add hua to ye path invalid ho jayega 
    
    let checkoutBtn = await driver.findElement(
            By.xpath('/html/body/div/div/div/div[2]/div[2]/div[3]/div[3]')
        );
    */

    await checkoutBtn.click();
    console.log("Clicked Successful");
    //wait ui to load
    await driver.sleep(1000);

    console.log("Entering login details...");
    
    let Username = "demouser";
    let Password = "testingisfun99";

    await selectDropdown(driver, 'username', Username);
    await selectDropdown(driver, 'password', Password);

    //login
    await driver.findElement(By.id('login-btn')).click();
    console.log("Clicked Login Button");

    //wait for ui to load
    await driver.sleep(1000);


    //now we will checkout
    let fName="Abdul",lName="Rahman",adrs="Browserstack Office",state="Maharashtra",pCode="400063";
    await driver.findElement(By.id('firstNameInput')).sendKeys(fName);
    await driver.findElement(By.id('lastNameInput')).sendKeys(lName);
    await driver.findElement(By.id('addressLine1Input')).sendKeys(adrs);
    await driver.findElement(By.id('provinceInput')).sendKeys(state);
    await driver.findElement(By.id('postCodeInput')).sendKeys(pCode);

    await driver.findElement(By.id('checkout-shipping-continue')).click();
    console.log("checkout Done");
    await driver.sleep(1000);
    await driver.findElement(By.id('downloadpdf')).click();

    await driver.sleep(5000);

    }
    catch (e){
        console.log(e);
    }
    finally{
        driver.quit();
    }
}


//running the function 
runTest();