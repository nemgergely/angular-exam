import { Component, effect, Input, Signal } from '@angular/core';
import { CovidCompareService } from '../../../core/services/covid-compare-service';
import * as Highcharts from 'highcharts';
import { HighchartsChartComponent } from 'highcharts-angular';
import { MatAnchor, MatButton } from "@angular/material/button";
import { Observable } from 'rxjs';
import { CovidData } from '../../../core/models/covid-data-model';

@Component({
  selector: 'app-compare-chart-component',
  imports: [HighchartsChartComponent, MatAnchor, MatButton],
  templateUrl: './compare-chart-component.html',
  styleUrl: './compare-chart-component.scss'
})
export class CompareChartComponent {
  Highcharts = Highcharts;

  chartOptions: Highcharts.Options = {
    chart: { type: 'column' },
    title: { text: 'Covid adatok összehasonlítása' },
    xAxis: { categories: [] },
    series: [
      { type: 'column', name: 'Népesség (Millió fő)', data: [] },
      { type: 'column', name: 'Megbetegedések (Millió fő)', data: [] },
      { type: 'column', name: 'Halálozások (Ezer fő)', data: [] }
    ]
  };

  updateFlag = false;

  constructor(private covidCompareService: CovidCompareService) {
    effect(() => {
      this.clearChart();
      this.addToChart();
    });
  }

  resetChart() {
    this.covidCompareService.clear();
  }

  addToChart() {
    const data = this.covidCompareService.data();

    this.chartOptions = {
      ...this.chartOptions,
      xAxis: {
        categories: data.map(d => d.country)
      },
      series: [
        {
          type: 'column',
          name: 'Népesség (Millió fő)',
          data: data.map(d => d.population / 1000000)
        },
        {
          type: 'column',
          name: 'Megbetegedések (Millió fő)',
          data: data.map(d => d.confirmed / 1000000)
        },
        {
          type: 'column',
          name: 'Halálozások (Ezer fő)',
          data: data.map(d => d.deaths / 1000)
        }
      ]
    };
    this.toggleUpdateFlag();
  }

  clearChart() {
    const data = this.covidCompareService.data();

    if (!data.length) { 
      this.chartOptions = {
        ...this.chartOptions,
        xAxis: { categories: [] },
        series: [
          { type: 'column', name: 'Népesség (Millió fő)', data: [] },
          { type: 'column', name: 'Megbetegedések (Millió fő)', data: [] },
          { type: 'column', name: 'Halálozások (Ezer fő)', data: [] }
        ]
      }
      this.toggleUpdateFlag();
    }
  }

  toggleUpdateFlag() {
    this.updateFlag = true;

    queueMicrotask(() => {
      this.updateFlag = false;
    })
  }
}
