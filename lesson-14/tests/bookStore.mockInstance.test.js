import axios from 'axios';
import { getAllBooksDefault, axiosInstance, getAllBooks } from '../axios-example';

// тут показую що можна і axiosInstance мокати, лише для цього потрібна його явна передача в jest.spyOn як об'єкта, на відміну від axios.get який можна мокати напряму
test('should fetch books', async () => {
    const respData = { data: { books: [{ isbn: 'qqq' }] } };
    jest.spyOn(axios, 'get').mockResolvedValue(respData);

    expect(await getAllBooksDefault()).toEqual(respData);
});

test('should fetch books via instance', async () => {
    const respData = { data: { books: [{ isbn: 'qqq' }] } };
    const spy = jest.spyOn(axiosInstance, 'request').mockResolvedValue(respData);

    expect(await getAllBooks()).toEqual(respData);
    expect(spy).toHaveBeenCalledWith({ method: 'GET', url: '/BookStore/v1/Books' });
});