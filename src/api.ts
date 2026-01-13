export interface ProjectMetric {
  nombre: string;
  tareasCompletadas: number;
  bugsReportados: number;
  horasRegistradas: number;
}

export async function fetchProjectMetrics(): Promise<ProjectMetric[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          nombre: 'Dashboard UI',
          tareasCompletadas: 24,
          bugsReportados: 3,
          horasRegistradas: 48.5,
        },
        {
          nombre: 'API Backend',
          tareasCompletadas: 18,
          bugsReportados: 5,
          horasRegistradas: 56.25,
        },
        {
          nombre: 'Mobile App',
          tareasCompletadas: 31,
          bugsReportados: 2,
          horasRegistradas: 72.75,
        },
        {
          nombre: 'Database Migration',
          tareasCompletadas: 12,
          bugsReportados: 8,
          horasRegistradas: 35.5,
        },
        {
          nombre: 'Testing Suite',
          tareasCompletadas: 28,
          bugsReportados: 1,
          horasRegistradas: 64.0,
        },
      ]);
    }, 1000);
  });
}