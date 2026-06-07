class logoutpage{

    constructor(page){
        this.page = page;
        this.logoutmenu= page.locator('.oxd-userdropdown-name');
        this.logoutButton=page.getByRole('menuitem', { name: 'Logout' }) 
    }
    async logout(){
        await this.logoutmenu.click();
        await this.logoutButton.click();
    }
}
export default logoutpage;