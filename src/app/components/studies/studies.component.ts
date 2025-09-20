import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-studies',
  standalone: true,
  imports: [],
  templateUrl: './studies.component.html',
  styleUrl: './studies.component.scss',
})
export class StudiesComponent implements OnInit {
  patientStudies: study[] = [
    {
      fechaCita: '2025-09-19',
      id: 1,
      nombre: 'Hemograma completo',
      modalidadExamen:
        'US - 881112 - ECOGRAFIA CEREBRAL TRANSFONTANELAR CON TRANSDUCTOR DE 7.MHZ O MAS',
      estado: 'ENTREGADO',
    },
    {
      fechaCita: '2025-09-20',
      id: 2,
      nombre: 'Radiografía de tórax',
      modalidadExamen:
        'US - 881141 - ECOGRAFIA DE TIROIDES CON TRANSDUCTOR DE 7 MHZ O MAS',
      estado: 'EN ATENCION',
    },
    {
      fechaCita: '2025-09-22',
      id: 3,
      nombre: 'Ultrasonido abdominal',
      modalidadExamen: 'CR - 870001 - RADIOGRAFIA DE CRANEO SIMPLE',
      estado: 'ENTREGADO',
    },
    {
      fechaCita: '2025-09-25',
      id: 4,
      nombre: 'Perfil lipídico',
      modalidadExamen: 'CR - 870002 - PERFILOGRAMA CON CEFALOMETRIA',
      estado: 'ENTREGADO',
    },
    {
      fechaCita: '2025-09-28',
      id: 5,
      nombre: 'Resonancia magnética lumbar',
      modalidadExamen: 'US - 881305 - ECOGRAFÍA DE ABDOMEN SUPERIOR',
      estado: 'EN ENTREGA RESULTADO',
    },
    {
      fechaCita: '2025-09-19',
      id: 6,
      nombre: 'Hemograma completo',
      modalidadExamen:
        'US - 881141 - ECOGRAFIA DE TIROIDES CON TRANSDUCTOR DE 7 MHZ O MAS',
      estado: 'EN ENTREGA RESULTADO',
    },
    {
      fechaCita: '2025-09-20',
      id: 7,
      nombre: 'Radiografía de tórax',
      modalidadExamen: 'US - 881240 - ECOGRAFIA DE TORAX: PERICARDIO O PLEURA',
      estado: 'EN VALIDACION',
    },
    {
      fechaCita: '2025-09-22',
      id: 8,
      nombre: 'Ultrasonido abdominal',
      modalidadExamen:
        'US - 881201 - ECOGRAFIA DE MAMA- CON TRANSDUCTOR DE 7 MHZ O MAS',
      estado: 'ENTREGADO',
    },
    {
      fechaCita: '2025-09-25',
      id: 9,
      nombre: 'Perfil lipídico',
      modalidadExamen: 'CR - 870002 - PERFILOGRAMA CON CEFALOMETRIA',
      estado: 'EN ENTREGA RESULTADO',
    },
    {
      fechaCita: '2025-09-28',
      id: 10,
      nombre: 'Resonancia magnética lumbar',
      modalidadExamen: 'CR - 870001 - RADIOGRAFIA DE CRANEO SIMPLE',
      estado: 'EN ATENCION',
    },
  ];

  studiesFiltered: study[] = [];

  ngOnInit(): void {
    this.studiesFiltered = [...this.patientStudies];
  }

  filterStudy(event: Event) {
    const value = (event.target as HTMLInputElement).value.toLowerCase();

    this.studiesFiltered = this.patientStudies.filter((s) =>
      s.modalidadExamen.toLowerCase().includes(value)
    );

    console.log(this.studiesFiltered.length);
  }
}

type study = {
  fechaCita: string;
  id: number;
  nombre: string;
  modalidadExamen: string;
  estado: string;
};
