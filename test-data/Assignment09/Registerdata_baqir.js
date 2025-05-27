module.exports = {
    URL:{
        url: 'https://demowebshop.tricentis.com',
        registerurl: 'https://demowebshop.tricentis.com/register',
        urlafterreg: 'https://demowebshop.tricentis.com/registerresult/1',
        Loginurl: 'https://demowebshop.tricentis.com/login',
    },
    ValidData: {
        Gender: "male",
        firstname: "John",
        lastname: "Doe",
        email: "",
        password: "asd@123",
        confirmpassword: "asd@123",
    },
    RegisteredData: {
        Gender: "male",
        firstname: "John",
        lastname: "Doe",
        email: "baqirshah@gmail.com",
        password: "asd123",
        confirmpassword: "asd123"
    },
    SummaryError:{
        message: "The specified email already exists",
    },
    Passworderror: {
        message: "The password and confirmation password do not match."
    },
    EmailError: {
        message: "Wrong email",
    },
    Emptymadatoryfields: [
        "First name is required.",
        "Last name is required.",
        "Email is required.",
        "Password is required.",
        "Password is required.",
        "Weak Password.",
    ],
    StrongPassword: {
        password: "123456",
    },
    length:{
        password: "12345678910abcdefghijklmnopqrstuvwxyz",
        email: "123478910abcdefghijklmnopqrstuvwxyz@gg.com"
    },
    SQLinjection: {
        query: "' OR '1'='1",
        emailquery: "b'OR'1'='1@gmail.com"
    },
    XSSvul: {
        XSS: "><script>alert(1)</script>",
        XSSemail: "<script>alert(1)</script>@gmail.com"
    }
}