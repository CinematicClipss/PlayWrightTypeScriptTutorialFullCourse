import { expect, Locator, Page } from "@playwright/test";
import { link } from "node:fs";


export class PlaylistPage {

    readonly page:Page;



    constructor(page:Page){
        this.page=page;


        // Elements
    

    }

    // Methods

    async validatePageTitle (title:string) {
        await expect(this.page).toHaveTitle(title);

    }

    
}