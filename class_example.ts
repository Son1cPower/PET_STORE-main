// @ts-ignore
import { Page } from '@playwright/test';

export class HomePage {

  // ========== Constructor ==========




  //Свойства Класса !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

  // ========== Static data ==========
   private url = '/';

  // ========== Locators ==========
   private banner = this.page.locator('data-test=banner');
  private searchButton = this.page.locator('data-test=search-button');
  private searchField = this.page.locator('data-test=search-input');



  // Методы Класса !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

  // ========== Actions ==========
  async open() {
    await this.page.goto(this.url);
  }

  async getBannerText() {
    return await this.banner.textContent();
  }

  async search(text: string) {
    await this.searchField.fill(text);
    await this.searchButton.click();
  }
}


const homePage = new HomePage();
const homePage2 = new HomePage();
const homePage3 = new HomePage();



homePage

homePage.open();





const obj = {
    key_1: 'value_1',
    key_2: 'value_2',
    key3: function() {
        console.log('Hello from key3 function!');
    }
}








obj



