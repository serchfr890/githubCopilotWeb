import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectMetric } from '../api';

@Component({
  selector: 'app-line-chart',
  imports: [CommonModule],
  template: `
    <div class="chart-container">
      <h2>Bugs Reportados por Proyecto</h2>
      <svg class="line-chart" viewBox="0 0 800 300">
        <!-- Grid lines -->
        <line x1="50" y1="30" x2="50" y2="250" stroke="#333" stroke-width="2" />
        <line x1="50" y1="250" x2="750" y2="250" stroke="#333" stroke-width="2" />
        
        <!-- Data points and lines -->
        <polyline 
          [attr.points]="getPolylinePoints()" 
          fill="none" 
          stroke="#2196F3" 
          stroke-width="3" 
          stroke-linejoin="round"
        />
        
        <!-- Data points circles -->
        <circle 
          *ngFor="let point of getDataPoints(); let i = index"
          [attr.cx]="point.x"
          [attr.cy]="point.y"
          r="5"
          fill="#2196F3"
        />
        
        <!-- Labels -->
        <text 
          *ngFor="let label of getLabels(); let i = index"
          [attr.x]="50 + (i * labelSpacing)"
          y="270"
          text-anchor="middle"
          font-size="12"
        >
          {{ label }}
        </text>
        
        <!-- Y-axis labels -->
        <text x="20" y="255" font-size="12" text-anchor="end">0</text>
        <text x="20" y="175" font-size="12" text-anchor="end">5</text>
        <text x="20" y="95" font-size="12" text-anchor="end">10</text>
      </svg>
    </div>
  `,
  styles: [`
    .chart-container {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      margin-top: 20px;
    }
    .line-chart {
      width: 100%;
      max-width: 800px;
      height: auto;
      border: 1px solid #ddd;
      background: white;
      border-radius: 4px;
    }
  `]
})
export class LineChartComponent {
  metrics = input<ProjectMetric[]>([]);
  labelSpacing = 140;

  getDataPoints() {
    const maxBugs = Math.max(...this.metrics().map(m => m.bugsReportados), 1);
    return this.metrics().map((metric, i) => ({
      x: 50 + (i * this.labelSpacing),
      y: 250 - ((metric.bugsReportados / maxBugs) * 220)
    }));
  }

  getPolylinePoints(): string {
    return this.getDataPoints()
      .map(point => `${point.x},${point.y}`)
      .join(' ');
  }

  getLabels(): string[] {
    return this.metrics().map(m => m.nombre);
  }
}
