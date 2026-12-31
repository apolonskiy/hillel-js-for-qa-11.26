

import axios from 'axios';


// axios.get('https://demoqa.com/BookStore/v1/Books')
//     .then(response => {
//         console.log(response.data);
//     })
//     .catch(error => {
//         console.error(error);
//     });

export const getAllBooksDefault = async () => await axios.get('https://demoqa.com/BookStore/v1/Books');

export const axiosInstance = axios.create({
    baseURL: 'https://demoqa.com',
    validateStatus: () => true
});

export const getAllBooks = async () => await axiosInstance.request({
    method: 'GET',
    url: '/BookStore/v1/Books'
});

export const userAuth = async (userName, password) => await axiosInstance.request({
    method: 'POST',
    url: '/Account/v1/Login',
    data: {
        userName,
        password
    }
})

export const getUserData = async (userId, headers) => await axiosInstance.request({
    method: 'GET',
    url: `/Account/v1/User/${userId}`,
    headers
})


export const postUserBooks = async (userId, bookId, headers) => await axiosInstance.request({
    method: 'POST',
    url: `/BookStore/v1/Books`,
    headers,
    data: {
        userId,
        collectionOfIsbns: [
            {
                isbn: bookId
            }
        ]
    }
})

export const deleteAllUserBooks = async (userId, headers) => await axiosInstance.request({
    method: 'DELETE',
    url: `/BookStore/v1/Books`,
    headers,
    params: {
        UserId: userId
    }
})

// const main = async () => {
//     // const responseBooks = await axios.get('https://demoqa.com/BookStore/v1/Books', {
//     //     params: {
//     //         someParam: 'someValue'
//     //     }
//     // });
//     // console.log(responseBooks.data);

//     // const responseBooksRequest = await axios.request({
//     //     method: 'GET',
//     //     url: 'https://demoqa.com/BookStore/v1/Books',
//     //     params: {
//     //         someParam: 'someValue'
//     //     }
//     // })



//     // axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${userAuth.data.token}`;



//     // console.log((await getUserData()).data);
//     // console.log('THIS LOGGED')
// };

// main();