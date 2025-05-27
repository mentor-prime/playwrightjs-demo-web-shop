const { Registration } = require("../Pages/Assignment#09/RegisterPage_salma");
const { EmptyData } = require("./Assignment#09/Registrationdata_salma");


module.exports = {
    url:{
         login: "https://demowebshop.tricentis.com/login",
         dashboard: "https://demowebshop.tricentis.com/",   
    },
    ValidData: {
        email: "samn@gmail.com",   
        Password:'123456',
    },
    InvalidEmail:{
       email:Registration.generateInvalidEmail(),
       Password: "123456",
    },
    InvalidPassword: {
        email: "swann@gmail.com",   
        Password: "1234",
    },
    EmptyData: {
        email:"",
        Password: "",
    }   
};

