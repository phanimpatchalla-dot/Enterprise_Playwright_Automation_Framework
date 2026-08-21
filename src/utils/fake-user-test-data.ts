import { faker } from '@faker-js/faker';
import { isUint16Array } from 'node:util/types';

export interface user
{
    firstName: string,
    lastName: string,
    email: string,
    phone: number
}

export async function createCustomer(): Promise<user[]>
{
    const customer: user[] = [];
    for(var i= 0; i< 10; i++)
    {
     customer[i] = {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        phone: Number(faker.phone.number())
    };
}
    return customer;
}

// call it in test -
 await createCustomer();