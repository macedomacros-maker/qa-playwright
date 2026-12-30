const { test, expect } = require("@playwright/test")

test("login com dados certos", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login")
  await page.fill("#username", "tomsmith")
  await page.fill("#password", "SuperSecretPassword!")
  await page.click("button[type=submit]")
  await expect(page.locator("#flash")).toContainText("You logged into a secure area!")
})
test("login com senha errada", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login")
  await page.fill("#username", "tomsmith")
  await page.fill("#password", "senhaerrada")
  await page.click("button[type=submit]")
  await expect(page.locator("#flash")).toContainText("Your password is invalid!")
})
test("login com usuario errado", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login")
  await page.fill("#username", "tomsmithy")
  await page.fill("#password", "SuperSecretPassword!")
  await page.click("button[type=submit]")
  await expect(page.locator("#flash")).toContainText("Your username is invalid!")
})