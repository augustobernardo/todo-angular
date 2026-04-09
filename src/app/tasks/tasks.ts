import { Component } from '@angular/core';

interface Task {
  id: number;
  title: string;
  description: string;
  day: string;
  hour: string;
  reminder: boolean;
  isCompleted: boolean;
}

@Component({
  selector: 'app-tasks',
  imports: [],
  templateUrl: './tasks.html',
})
export class Tasks {
  tasks = <Task[]>[
    {
      id: 1,
      title: 'Estudar programação',
      description: 'Estudar Angular',
      day: '20/04/2023',
      hour: '18h00',
      reminder: true,
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Fazer exercícios físicos',
      description: 'Ir na academia ou correr',
      day: '20/04/2023',
      hour: '19h00',
      reminder: true,
      isCompleted: false,
    },
  ];

  showDetails(task: Task) {
    console.log(task);
  }
}
