import {
    test,
    expect
} from "@playwright/test";
import registerat from "./register_husnain_variables";

const rgister_file = new registerat()

test("navigate to signup page", async ({page}) => {

    await rgister_file.navigate_to_signup_page(page)

})
test("valid registration", async ({page}) => {

    await rgister_file.valid_registration(page)
})
test("missing gender in registration", async ({page}) => {
    await rgister_file.missing_gender(page)

})
test("missing first name in registration", async ({page}) => {

    await rgister_file.missing_firstname(page)

})
test("missing last name in registration", async ({page}) => {

    await rgister_file.missing_lastname(page)
})
test("missing passwrod in registration", async ({page}) => {
    await rgister_file.missing_password(page)


})

test("missing confirm passwrod in registration", async ({page}) => {

    await rgister_file.missing_cpassword(page)

})
test("missing all fields and click register button", async ({page}) => {

    await rgister_file.missing_all_fields(page)


})
test("too short first and last name", async ({page}) => {

    await rgister_file.tooshortfirstandlastname(page)
})
test("too long first and last name", async ({page}) => {

    await rgister_file.toolongfirstandlastname(page)

})
test("check wether verifictaion email sent after entering any random email", async ({page}) => {
    await rgister_file.checkverificationafteranyrandomemail(page)

})
test("using alphanumeric password in first and last name", async ({page}) => {

    await rgister_file.alphanumericfirstandlastname(page)
})
test("entering too short passwrod during registration", async ({page}) => {

    await rgister_file.tooshortpassword(page)

})
test("entering too long passwrod during registration", async ({page}) => {

    await rgister_file.toolongpassword(page)

})
test("entering invalid email", async ({page}) => {

    await rgister_file.invalidemail(page)

})
test("entering already registered email", async ({page}) => {

    await rgister_file.alreadyregisteredemail(page)

})