import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BarData {
  label: string;
  value: number;
}

@Component({
  selector: 'app-grafico-de-barras',
  imports: [CommonModule],
  template: `
    <div class="chart-container">
      <h2>{{ titulo() }}</h2>
      <div class="chart">
        <div *ngFor="let item of datos()" class="bar-item">
          <div class="bar-label">{{ item.label }}</div>
          <div class="bar-wrapper">
            <div class="bar" [style.width.%]="(item.value / maxValue) * 100">
              {{ item.value }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chart-container {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      margin-top: 20px;
    }
    .chart {
      margin-top: 15px;
    }
    .bar-item {
      margin-bottom: 15px;
    }
    .bar-label {
      font-size: 14px;
      margin-bottom: 5px;
      font-weight: 500;
    }
    .bar-wrapper {
      background: #e0e0e0;
      height: 30px;
      border-radius: 4px;
      overflow: hidden;
    }
    .bar {
      background: linear-gradient(90deg, #4CAF50, #45a049);
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 10px;
      color: white;
      font-weight: bold;
      transition: width 0.3s ease;
    }
  `]
})
export class GraficoDeBarras {
  titulo = input<string>('Gráfico de Barras');
  datos = input<BarData[]>([]);

  get maxValue(): number {
    return Math.max(...this.datos().map(d => d.value), 1);
  }
}
