import { test, expect, APIRequestContext } from '@playwright/test';
import path from 'path/win32';

/* Note: dont use try catch in tests. PW provides excellent failure reporting. Use  where you need to add meaningful context, perform cleanup,
 handle expected/recoverable errors, validate env config, API Utilities , handle external dependencies, log framework-level failures or fail fast
    PW has fixtures for setup and teardown, so we can use that instead of global setup/teardown for deleting temp files, test data, db records, API resources, temp env variables */

async function getCustomer(request: APIRequestContext) {   // useful for global setup or configuration
    const response = request.get('/customers/123');

    try {
        if (!(await response).ok)
            throw new Error(`Failed to fetch customer data: ${response.status()} ${response.statusText()}`);
    }
    catch (error) {
        throw new Error('test env is needed');
        if (error instanceof Error) { }
    }  // TS doesnt automatically assume the caught value is an error


    finally { console.log('This runs whether the operation succeeds or fails. This is for cleanup operations, like closing files or releasing resources.') }
}

// Interface - define object contracts and can be implemented by classes
interface User { username: string; role:string; dept?: string; }  // Interface defines structure. Interface with optional properties
const adminUser:User = {username: 'phani', role: 'Principal'};
const qaUser:User = {username: 'phani', role: 'Principal', dept: 'QA'};
const users: User[] = [{username: 'phani', role: 'Principal'}, {username: 'phani', role: 'Principal', dept: 'QA'}]

// Type aliases are more flexible as they represent objects as well as unions, primitives, tuples and other type compositions
// string unions are simpler than Enums 
type Environment = 'dev' | 'qa' | 'st' | 'pr';
const env: Environment = 'qa'; // only values from above are allowed
type user = { username: string; role: string;};  // here either interface or type can work
enum Env { Dev, QA, Prod};
const env = Env.QA;

//readonly values can be assigned while object initialization through constructor

// Generics - type will be determined when function is used
async function get<T>(url: string): Promise<T> {
    const resp = await request.get(url);
    return await resp.json();
}
const cust = await get<user>("/customer/1123");

// access modifiers - public (outside class) , private, protected ( inside class and derived class)

//abstract class - class extending must implement
export abstract class BaseClass{
    constructor(protected page: Page){}
    abstract navigate():Promise<void>;}


    class LoginPage extends BasePage{
        async navigate(): Promise<void> { await this.page.goto('/login'); }
    }