import { Injectable, signal } from '@angular/core';
import { CovidData } from '../models/covid-data-model';

@Injectable({
  providedIn: 'root',
})
export class CovidCompareService {
  private _data = signal<CovidData[]>([]);
  data = this._data.asReadonly();

  addCountry(entry: CovidData): void {
    this._data.update(current => {
      const exists = current.some(
        d => d.country.toLowerCase() === entry.country.toLowerCase()
      );

      if (exists) {
        return current;
      }

      return [...current, entry];
    });
  }

  clear(): void {
    this._data.set([]);
  }
}
