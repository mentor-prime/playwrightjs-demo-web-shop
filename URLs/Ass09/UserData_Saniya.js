const getTimestampEmail = (domain = 'test.com') => {
    return `user${Date.now()}@${domain}`;
};

module.exports = {
    getValidUser: () => ({
        firstname: 'Saniya',
        lastname: 'Muskan',
        email: getTimestampEmail(),         
        password: 'Test+03',
    }),

    getInvalidEmailUser: () => ({
        firstname: 'Saniya',
        lastname: 'Muskan',
        email: 'smu.2025pseb3gmail.com',     
        password: 'Test+03',
    }),

    getInvalidDomainEmailUser: () => ({
        firstname: 'Saniya',
        lastname: 'Muskan',
        email: getTimestampEmail('invalid_domain'),  
        password: 'Test+03',
    }),

    getWeakPasswordUser: () => ({
        firstname: 'Saniya',
        lastname: 'Muskan',
        email: getTimestampEmail(),
        password: '123456', 
    }),

    getMinLengthNameUser: () => ({
        firstname: 'A',
        lastname: 'B',
        email: getTimestampEmail(),
        password: 'Test+03',
    }),

    getMaxLengthNameUser: () => ({
        firstname: 'A'.repeat(50),
        lastname: 'B'.repeat(50),
        email: getTimestampEmail(),
        password: 'Test+03',
    }),

    getInvalidCharNameUser: () => ({
        firstname: '2@0%',
        lastname: '2@0%',
        email: getTimestampEmail(),
        password: 'Test+03',
    }),

    URLs: {
        RegisterPage: 'https://demowebshop.tricentis.com/register',
        RegisterResultPage: 'https://demowebshop.tricentis.com/registerresult/1',
    }
};
