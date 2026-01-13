import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectMetric } from '../api';

@Component({
  selector: 'app-bar-chart',
  imports: [CommonModule],
  template: `
    <div class="chart-container">
      <h2>Tareas Completadas por Proyecto</h2>
      <div class="chart">
        <div *ngFor="let metric of metrics()" class="bar-item">
          <div class="bar-label">{{ metric.nombre }}</div>
          <div class="bar-wrapper">
            <div class="bar" [style.width.%]="(metric.tareasCompletadas / maxTasks) * 100">
              {{ metric.tareasCompletadas }}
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
export class BarChartComponent {
  metrics = input<ProjectMetric[]>([]);
  
  get maxTasks(): number {
    return Math.max(...this.metrics().map(m => m.tareasCompletadas), 1);
  }
}
