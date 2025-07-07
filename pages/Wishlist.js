const { expect } = require("@playwright/test");

class WishlistPage {
    constructor(page) {
        this.page = page;
        this.pageTitle = this.page.locator('.page-title');
        this.wishlist_Link = this.page.getByRole('link', { name: /Wishlist/i }).first();
        this.wishlist_Qty = this.page.locator("//a[@href='/wishlist']//span[@class='wishlist-qty']");
        this.wishlist_Btn = this.page.getByRole('button', { name: 'Add to wishlist' });
        this.wishlist_ShareLink = this.page.locator('.share-info');
        this.addToCartBtn = this.page.locator('input[value="Add to cart"]');
        this.productLinkInWishlist = page.locator('.wishlist-content .product a');
        this.productTitleOnPDP = page.locator('div.product-name h1');
        this.qtyInputs = page.locator('input.qty-input');
        this.updateBtnonWishhlist = this.page.locator('input[name="updatecart"]');
        this.pricePerItemElement = page.locator('span.product-unit-price');
        this.totalPriceElement = page.locator('span.product-subtotal');
        this.jewelryMenuLink = page.locator('a[href="/jewelry"]').first();
        this.lengthTextbox = this.page.locator('.textbox');
        this.addToWishlistBtn = page.locator('.add-to-wishlist-button');
        this.successMsg = page.locator('#bar-notification .content', { hasText: 'The product has been added to your' });
        this.updateCartBtn = this.page.locator('input[name="updatecart"]');
        this.emailFriendBtn = this.page.locator('.email-a-friend-wishlist-button');
        this.wishlist_emptyMessage = this.page.locator('.wishlist-content');
    }
    async navigateToWishlist() {
        await this.wishlist_Link.click();
        console.log("Navigated to Wishlist");
    }
    async assertWishlistPageUrl() {
        await expect(this.page).toHaveURL('https://demowebshop.tricentis.com/wishlist');
        console.log("Wishlist URL is correct");
    }
    async verifyPageTitle(expectedTitle) {
        await expect(this.pageTitle).toHaveText(expectedTitle);
    } async navigateToJewelryCategory() {
        await this.jewelryMenuLink.click();
    }
    async clickProduct(productName) {
        const product = this.page.locator('.product-title a', { hasText: productName });
        await product.click();
    }
    async enterLength(expectedLength) {
        await this.lengthTextbox.fill(expectedLength.toString());
    }

    async clickAddToWishListButton() {
        await this.addToWishlistBtn.click();
    }
    async verifyWishlistAddSuccessMsg() {
        await expect(this.successMsg).toBeVisible();
    }
    async verifyItemOnWishlistScreen(productName) {
        const productLink = this.page.locator('.product a', { hasText: productName });
        await expect(productLink).toHaveText(productName);
        await expect(productLink).toBeVisible();
    }
    async removeItemFromWishlist(productName) {
        const productRow = this.page.locator('tr', { hasText: productName });
        const removeCheckbox = productRow.locator('input[name="removefromcart"]');
        await removeCheckbox.check();
    }
    async clickUpdateCartBtn() {
        await this.updateCartBtn.click();
    }
    async addItemToCartFromWishlist(productName) {
        const productRow = this.page.locator('tr', { hasText: productName });
        const addToCartCheckbox = productRow.locator('input[name="addtocart"]');
        await addToCartCheckbox.check();
        await this.addToCartBtn.click();
    }

    async shareWishlistItemViaEmail() {
        await this.emailFriendBtn.click();
    }
    async updateProductByQuantityByIndex(index, quantity) {
        await expect(this.qtyInputs.nth(index)).toBeVisible();
        await this.qtyInputs.nth(index).fill(quantity.toString());
        await this.updateBtnonWishhlist.click();

        console.log(`Updated product ${index + 1} quantity to: ${quantity}`);
    }
    async verifyWishlistEmpty() {
        await expect(this.wishlist_emptyMessage).toBeVisible();
        console.log("Verified Wishlist is empty");

    }
}
module.exports = { WishlistPage };