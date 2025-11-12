/* Import Playwright Test Runner modules
'test' is used to define a test case
'expect' is used for assertions (checking if something happened as expected)
*/
import { test, expect } from '@playwright/test';
/* Define a test case named 'test'
'"test"' is the name of the test. You can change it to something descriptive.
'async ({ page })' gives you a Page object, which represents a browser tab
'async' allows us to use await for asynchronous actions (like clicking or typing)
*/
test('test', async ({ page }) => {
/* Navigate to the TodoMVC demo page
await waits until the page fully loads before moving to the next step.
*/
  await page.goto('https://demo.playwright.dev/todomvc/#/');
/* Click on the input textbox where we add a new todo
'getByRole('textbox', { name: '...' })' finds the input field by its accessibility role and label.
'.click()' focuses the input so you can type into it.
*/
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
/* Type 'Learn Playwright' into the textbox
'.fill('Learn Playwright')' types the text into the textbox.
*/
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Learn Playwright');
/* Press Enter to add the todo item
'.press('Enter')' simulates pressing the Enter key to submit the new todo.
*/
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
/* Check the checkbox to mark the todo as completed
'.check()' marks it as completed
*/
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
/* Click on the 'Completed' filter to view only completed todos
Finds the Completed filter link and clicks it
Only shows todos that are marked as completed
*/
  await page.getByRole('link', { name: 'Completed' }).click();
/* Click the 'Clear completed' button to remove all completed todos
Finds the Clear completed button and clicks it
Deletes all completed todos from the list
*/
  await page.getByRole('button', { name: 'Clear completed' }).click();
});