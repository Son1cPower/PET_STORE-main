import http , { Params, RequestBody } from 'k6/http';
import {BASE_URL} from '../../config/frameworkConfig.ts';

export class BaseRequests {

constructor(protected readonly baseUrl = BASE_URL) {
this.baseUrl = baseUrl;
}


GET(path: string, params?:Params) {
return http.get(`${this.baseUrl}${path}`, params);
}

POST(path: string, body: RequestBody | null, params?:Params) {
return http.post(`${this.baseUrl}${path}`, body, params);
}

}


