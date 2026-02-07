const request = require('supertest');
const app = require('../auth');

let token;

describe('JWT Authentication & Authorization', () => {

    test('Login berhasil dan menghasilkan token JWT', async () => {
        const res = await request(app)
        .post('/login')
        .send({ username: 'admin' });

        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBeDefined();

        token = res.body.token;
    });

    test('Akses ke protected route ditolak karena token tidak disertakan', async () => {
        const res = await request(app)
        .get('/secure-endpoint');

        expect(res.statusCode).toBe(401);
        expect(res.body.message)
        .toBe('Akses ditolak karena token tidak disertakan.');
    });

    test('Akses ke protected route gagal karena token tidak valid', async () => {
        const res = await request(app)
        .get('/secure-endpoint')
        .set('Authorization', 'token-salah');

        expect(res.statusCode).toBe(401);
        expect(res.body.message).toBe('Token tidak valid.');
    });

    test('Akses ke protected route berhasil dengan token yang valid', async () => {
        const res = await request(app)
        .get('/secure-endpoint')
        .set('Authorization', token);

        expect(res.statusCode).toBe(200);
        expect(res.body.message)
        .toBe('Akses ke protected route berhasil.');
    });

});