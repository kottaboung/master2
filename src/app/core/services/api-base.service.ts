import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { QueryParams } from '../../shared/models/shared-api.model';

export interface ApiRequestOptions {
  baseUrl?: string;
  params?: QueryParams | Record<string, string | number | boolean | undefined | null>;
}

@Injectable({ providedIn: 'root' })
export class ApiBaseService {
  private readonly http = inject(HttpClient);

  get<T>(path: string, options: ApiRequestOptions = {}): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(this.buildUrl(path, options.baseUrl), {
      params: this.buildParams(options.params)
    });
  }

  post<T, B = unknown>(path: string, body: B, options: ApiRequestOptions = {}): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(this.buildUrl(path, options.baseUrl), body, {
      params: this.buildParams(options.params)
    });
  }

  put<T, B = unknown>(path: string, body: B, options: ApiRequestOptions = {}): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(this.buildUrl(path, options.baseUrl), body, {
      params: this.buildParams(options.params)
    });
  }

  patch<T, B = unknown>(path: string, body: B, options: ApiRequestOptions = {}): Observable<ApiResponse<T>> {
    return this.http.patch<ApiResponse<T>>(this.buildUrl(path, options.baseUrl), body, {
      params: this.buildParams(options.params)
    });
  }

  delete<T>(path: string, options: ApiRequestOptions = {}): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(this.buildUrl(path, options.baseUrl), {
      params: this.buildParams(options.params)
    });
  }

  private buildUrl(path: string, baseUrl: string = environment.apiBaseUrl): string {
    const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
    const normalizedPath = path.replace(/^\//, '');
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  private buildParams(params?: ApiRequestOptions['params']): HttpParams | undefined {
    if (!params) {
      return undefined;
    }

    let httpParams = new HttpParams();

    for (const [key, value] of Object.entries(params)) {
      if (value === null || value === undefined || value === '') {
        continue;
      }

      httpParams = httpParams.set(key, String(value));
    }

    return httpParams;
  }
}
