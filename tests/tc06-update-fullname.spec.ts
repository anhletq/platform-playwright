import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';
import profileData from '../testData/profile.json';
import userData from '../testData/user.json';
import { restoreProfileName } from '../utils/apiHelper';

test.describe('TC06 Update Full Name', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        userData.username,
        userData.password
    );
  });

  profileData.forEach((data) => {

    test(
      'Update Full Name then cleanup via API',
      async ({ page, request }) => {

        const profilePage = new ProfilePage(page);

        await profilePage.openProfile();

        // Lưu tên hiện tại
        const originalName = await page
          .getByTestId('profile-name')
          .inputValue();

        // Update bằng UI
        await profilePage.updateFullName(
          data.newName
        );

        await profilePage.verifyUpdateSuccess();

        await profilePage.verifyName(
          data.newName
        );

        const token = await page.evaluate(
          () => sessionStorage.getItem('token')
        );

        expect(token).not.toBeNull();

        // Cleanup bằng API
        const response =
          await restoreProfileName(
            request,
            token!,
            originalName
          );

        expect(response.ok()).toBeTruthy();

        // Reload để verify cleanup
        await page.reload();

        await expect(
          page.getByTestId('profile-name')
        ).toHaveValue(originalName);

      }
    );

  });

});