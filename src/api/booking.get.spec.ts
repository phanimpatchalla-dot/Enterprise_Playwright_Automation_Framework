import {test, expect, request} from '@playwright/test';

test.describe('restful broker tests', () => 
{
    test("get booking", async({request}) => 
    {
        const authResponse = request.post('/auth', {data: {'username': 'admin', 'password': 'password123'}});
        const token = (await (await authResponse).body()).token;
        const bookingResponse = request.get('/booking', {headers: {AuthenticationToken: $'{token}'}});
        await expect(bookingResponse.status).toBeOK;
        await expect(bookingResponse).toHaveCount(>0);
        await expect(bookingResponse).toMatchObject([]);
        console.log(bookingResponse.body.json[0].message);
    }
    });