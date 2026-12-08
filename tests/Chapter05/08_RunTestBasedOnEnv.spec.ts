
import {test} from "../../src/fixture/TestFixture"

test('Page Object Model Test in Playwright', async ({ page, homePage, resultPage, playListPage, testData }) => {

    console.log('Test execution started.....');

    // Create object of homepage
    
    await homePage.goToURL();
    await homePage.searchWithKeywords(String(testData.Module1TestData?.Skill1));

    // Create object of resultpage
   
    await resultPage.clickOnPlaylist(String(testData.Module1TestData?.Skill1));


    // Create object of playlistpage
   
    await playListPage.validatePageTitle(String(testData.Module1TestData?.Skill1)+' - YouTube')

    console.log(`Skill : ${String(testData.Module1TestData?.Skill1)}`);
     console.log(`Skill : ${String(testData.Module1TestData?.Skill2)}`);
      console.log(`Skill : ${String(testData.Module1TestData?.Skill3)}`)



  
});