//import { Page } from '@playwright/test';
import { Page, Locator } from '@playwright/test';
class LoginPage {
private usernameInput: Locator;
private passwordInput: Locator;
private loginButton: Locator;
  constructor(private page: Page) {//Declare a private property called page.
    //Receive a parameter called page 
     //Assign the received parameter to the class property using this.page = page.
    //TypeScript does all three things automatically.
  //This feature is called a parameter property.
     // Define your locators here
    this.usernameInput= page.getByPlaceholder('username');
    this.passwordInput = page.getByPlaceholder('password');
    this.loginButton = page.getByRole('button',{name:'Login'});
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
    
  }
  
}

export default LoginPage;