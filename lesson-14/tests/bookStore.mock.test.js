import axios from 'axios';
import { getAllBooksDefault } from '../axios-example';

jest.mock('axios');

test('should fetch users', async () => {
    const respData =  { books: [{ isbn: 'qqq' }] } ;
    axios.get.mockResolvedValue(respData);

    // or you could use the following depending on your use case:
    // axios.get.mockImplementation(() => Promise.resolve(resp))
    const resp = await getAllBooksDefault();
    expect(resp).toEqual(respData);
});