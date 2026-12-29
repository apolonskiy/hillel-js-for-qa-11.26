import { getAllBooks, userAuth, getUserData, postUserBooks, deleteAllUserBooks } from '../axios-example';


describe('Book Store API', () => {
    let userId;
    let token;
    let books;
    beforeAll(async () => {
        const resp = await userAuth('andrii_1', 'TestPass1!');
        userId = resp.data.userId;
        token = resp.data.token;
    });

    afterEach(async () => {
        const resp = await deleteAllUserBooks(userId, {
            Authorization: `Bearer ${token}`
        });
    })

    test('should fetch books from the API', async () => {
        const resp = await getAllBooks();
        expect(resp.status).toBe(200);
        expect(resp.data.books.length).toBe(8);
        expect(resp.data.books.every(book => book.hasOwnProperty('isbn') && book.hasOwnProperty('title'))).toBeTruthy();
        books = resp.data.books;
    });


    test('should fetch user data by ID', async () => {
        const resp = await getUserData(userId, {
            Authorization: `Bearer ${token}`
        });
        expect(resp.status).toBe(200);
        expect(resp.data).toHaveProperty('userId', userId);
        expect(resp.data).toHaveProperty('books');
        expect(resp.data).toHaveProperty('username', 'andrii_1');
    });

    test('should add book to user', async () => {
        const resp = await postUserBooks(userId, books[0].isbn, {
            Authorization: `Bearer ${token}`
        });
        expect(resp.status).toBe(201);
        expect(resp.data.books[0]).toHaveProperty('isbn', books[0].isbn);
    });

});