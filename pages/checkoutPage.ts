import {Page,Locator} from '@playwright/test';
export class CheckoutPage{
       private firstName : Locator;
       private lastName : Locator;
       private zipCode : Locator;
       private continueButton : Locator;
       private finishButton : Locator;
constructor(private page:Page){
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.zipCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button',{name:'Continue'});
    this.finishButton=page.getByRole('button',{name:'Finish'});
}
async fillInformation(firstname:string,lastname: string,zipCode:string){
await this.firstName.fill(firstname);
await this.lastName.fill(lastname);
await this.zipCode.fill(zipCode);
}
async continueToOverview(){
    await this.continueButton.click();
}
async finishOrder(){
    await this.finishButton.click();
}

}