import axios from 'axios';
import { getAllBooksDefault } from '../axios-example';

jest.mock('axios');

test('should fetch users', async () => {
    const respData =  { books: [{ isbn: 'qqq' }] } ;
    axios.get.mockResolvedValue(respData);

    const resp = await getAllBooksDefault();
    expect(resp).toEqual(respData);
});