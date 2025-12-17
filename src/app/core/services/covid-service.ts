import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError, catchError } from 'rxjs';
import { CovidData } from '../models/covid-data-model';

@Injectable({
  providedIn: 'root',
})
export class CovidService {
  private baseUrl = 'https://europe-central2-webuni-js-covid-exam.cloudfunctions.net';

  constructor(private http: HttpClient) {}

  getCases(country: string) {
    return this.http.get<CovidData>(`${this.baseUrl}/cases?country=${country}`)
      .pipe(
        catchError(() => {
          return throwError(() => new Error('Hiba történt az API hívásakor'));
        })
    );;
  }
}
