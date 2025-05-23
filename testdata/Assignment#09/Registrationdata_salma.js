const { Registration } = require("../../Pages/Assignment#09/RegisterPage_salma");

module.exports = {  
    Url:{
        register:"https://demowebshop.tricentis.com/register",
        dashboard:"https://demowebshop.tricentis.com/",
        login:"https://demowebshop.tricentis.com/login",
        registeredurl:"https://demowebshop.tricentis.com/registerresult/1"
    
    },
    ValidData: {
        firstname: "abc123",
        lastname: "dsnrl",
        email: Registration.generateRandomEmail(),
        password: "pa123456",
        confirmPassword: "pa123456",
    },

    InvalidData: {
        firstname:"iakej",
        lastname: "@#$%^&*",
        email: Registration.generateInvalidEmail(),
        password: "p23",
        confirmPassword: "p23"  
    },
    InvalidFirstName: { 
        firstname: "1234567890",
        lastname: "dsnrl",
        email: Registration.generateRandomEmail(),
        password: "pa123456",   
        confirmPassword: "pa123456",

    },
    InvalidLastName: {
        firstname: "abc123",
        lastname: "1234567890",
        email: Registration.generateRandomEmail(),
        password    : "pa123456",       
        confirmPassword: "pa123456",
    },
    InvalidAlphanumeric: {
        firstname: "abc123",
        lastname: "dsnrl",
        email: Registration.generateRandomEmail(),
        password: "pa123456",
        confirmPassword: "pa123456",
    },
    WeekPassword: {
        firstname: "abc123",
        lastname: "dsnrl",
        email: Registration.generateRandomEmail(),
        password: "1234",
        confirmPassword: "1234",
    },
    EmptyData: {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        confirmPassword: "",
    },  
    IncompleteData: {
        firstname: "abc123",
        lastname: "dsnrl",
        email: "",
        password: "",
        confirmPassword: "",
    },
    LengthField: {
        firstname: "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz",
        lastname: "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz",
        email: Registration.generateRandomEmail(),
        password: "pa123456",
        confirmPassword: "pa123456",
    },  
}