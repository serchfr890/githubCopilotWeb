import { Component, signal, OnInit, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { fetchProjectMetrics, ProjectMetric } from '../api';
import { GraficoDeBarras, BarData } from './grafico-de-barras';
import { LineChartComponent } from './line-chart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GraficoDeBarras, LineChartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Dasboard de Proyectos');
  protected readonly projectMetrics = signal<ProjectMetric[]>([]);
  
  protected readonly tareasCompletadasData = computed(() =>
    this.projectMetrics().map(m => ({
      label: m.nombre,
      value: m.tareasCompletadas
    }))
  );

  ngOnInit() {
    this.fetchProjectMetricsData();
  }

  private async fetchProjectMetricsData() {
    const metrics = await fetchProjectMetrics();
    this.projectMetrics.set(metrics);
  }
}
