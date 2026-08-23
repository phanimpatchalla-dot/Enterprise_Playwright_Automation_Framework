import type {APIRequestContext, APIResponse} from '@playwright/test';

export class ApiClient{
    constructor(private readonly request: APIRequestContext){}
    
    async get<T>(url:string, header?: Record<string, string>): Promise<T>
    {
        const response = await this.request.get(url, { headers: header?? {} });
        return await response.json() as T;
    }

    async post<T>(url: string, header?: Record<string, string>, payloaddata?: unknown): Promise<T>{
        const response = await this.request.post(url, {
            headers: header ?? {},
            data: payloaddata
        });
        return await response.json() as T;
    }

    async put<T>(url: string, header?: Record<string, string>, payloaddata?: unknown): Promise<T>{
        const response = await this.request.post(url, {
            headers: header ?? {},
            
            data: payloaddata
        });
        return await response.json() as T;
    }
      async patch<T>(url: string, header?: Record<string, string>, payloaddata?: unknown): Promise<T>{
        const response = await this.request.post(url, {
            headers: header ?? {},
            data: payloaddata
        });
        return await response.json() as T;
    }

    async delete<T>(url: string, header?: Record<string, string>): Promise<T>{
        const response = await this.request.delete(url, {headers: header?? {}});
        return await response.json() as T;
    }
}