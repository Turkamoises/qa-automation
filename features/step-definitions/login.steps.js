const { Given, When, Then } = require('@wdio/cucumber-framework');

const BASE_URL = 'https://the-internet.herokuapp.com';
const LOGIN_URL = `${BASE_URL}/login`;

async function login(username, password) {
  await $('#username').waitForDisplayed({ timeout: 10000 });
  await $('#username').setValue(username);
  await $('#password').setValue(password);
  await $('button[type="submit"]').click();
}

Given('I am on the login page', async () => {
  await browser.url(LOGIN_URL);
  await $('#username').waitForDisplayed({ timeout: 10000 });
});

When('I login with valid credentials', async () => {
  await login('tomsmith', 'SuperSecretPassword!');
});

Then('I should see a success message', async () => {
  const flash = await $('#flash');
  await flash.waitForDisplayed({ timeout: 10000 });
  const text = await flash.getText();

  if (!text.includes('You logged into a secure area!')) {
    throw new Error(`Expected success message not found. Actual: "${text}"`);
  }
});

When('I login with invalid credentials', async () => {
  await login('wronguser', 'wrongpass');
});

Then('I should see an error message', async () => {
  const flash = await $('#flash');
  await flash.waitForDisplayed({ timeout: 10000 });
  const text = await flash.getText();

  // The site may show either username or password invalid depending on input
  const ok =
    text.includes('Your username is invalid!') ||
    text.includes('Your password is invalid!');

  if (!ok) {
    throw new Error(`Expected error message not found. Actual: "${text}"`);
  }
});

Given('I am logged in', async () => {
  await browser.url(LOGIN_URL);
  await login('tomsmith', 'SuperSecretPassword!');

  // Confirm we're in the secure area
  const flash = await $('#flash');
  await flash.waitForDisplayed({ timeout: 10000 });
});

When('I logout', async () => {
  const logoutBtn = await $('a.button.secondary.radius');
  await logoutBtn.waitForClickable({ timeout: 10000 });
  await logoutBtn.click();
});

Then('I should be redirected to the login page', async () => {
  await $('#username').waitForDisplayed({ timeout: 10000 });

  const url = await browser.getUrl();
  if (!url.includes('/login')) {
    throw new Error(`Expected to be on /login but was: ${url}`);
  }
});
