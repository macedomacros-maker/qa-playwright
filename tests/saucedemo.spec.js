const { test, expect } = require("@playwright/test")

test("login na loja", async ({ page }) => {
  await page.goto("https://www.saucedemo.com")
  await page.fill("#user-name", "standard_user")
  await page.fill("#password", "secret_sauce")
  await page.click("#login-button")
  await expect(page).toHaveURL(/inventory/)
})
test("login na lojac com senha errada", async ({ page }) => {
  await page.goto("https://www.saucedemo.com")
  await page.fill("#user-name", "standard_user")
  await page.fill("#password", "secret_sauce1")
  await page.click("#login-button")
  await expect(page.getByText("Epic sadface: Username and password do not match any user in this service")).toBeVisible()
})