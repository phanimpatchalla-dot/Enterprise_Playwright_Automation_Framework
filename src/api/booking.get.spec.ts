import {test, expect} from '@playwright/test';

test.describe('restful broker tests', () => 
{
    test("get booking", async({request}) => 
    {
        const authResponse =await request.post('/auth', {data: {'username': 'admin', 'password': 'password123'}});
        const response = await (authResponse).json();
        const token = response.token;
        const bookingResponse = await request.get('/booking', {headers: {Accept: '${token}'}});
        const bookings = bookingResponse.json();
        expect(bookingResponse.status).toBe(200);
        await expect(bookingResponse).toBe('OK');
        await expect(bookings).toBeGreaterThan(0);
        await expect(bookings).toBeInstanceOf(Array);
        console.log(response[0]);
    })
    });