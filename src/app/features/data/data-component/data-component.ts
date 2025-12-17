import { Component } from '@angular/core';
import { CovidService } from '../../../core/services/covid-service';
import { AuthService } from '../../../core/services/auth-service';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatCard } from '@angular/material/card';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { DecimalPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { CovidCompareService } from '../../../core/services/covid-compare-service';
import { CompareChartComponent } from "../compare-chart-component/compare-chart-component";
import { CovidData } from '../../../core/models/covid-data-model';

@Component({
  selector: 'app-data-component',
  imports: [MatFormField, MatCard, MatLabel, MatSelect, MatOption, MatButton, MatProgressSpinner, DecimalPipe, CompareChartComponent],
  templateUrl: './data-component.html',
  styleUrl: './data-component.scss',
})
export class DataComponent {
  protected readonly countries = [
    'Hungary',
    'France',
    'Slovakia',
    'Slovenia',
    'Austria',
    'Romania'
  ];

  selectedCountry = '';
  result: any = null;
  loading = false;
  error = '';

  constructor(
    private covidService: CovidService,
    private authService: AuthService, 
    private router: Router, 
    private covidCompareService: CovidCompareService
  ) {}

  loadData() {
    if (!this.selectedCountry) {
      return;
    }

    this.loading = true;
    this.error = '';

    if (this.authService.canSearch()) {
      this.covidService.getCases(this.selectedCountry).subscribe({
        next: (data) => {
          this.result = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Hiba történt az adatok betöltésekor';
          this.loading = false;
        }
      });
    } else {
      this.loading = false;
      this.router.navigate(['../auth/login']);
    }

    this.authService.incrementSearch();
  }

  addToCompare(entry: CovidData) {
    this.covidCompareService.addCountry(entry);
  }

  resetChart() {
    this.covidCompareService.clear();
  }
}
