import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    name: 'Desenvolvimento do Jarvis v2',
    status: 'Ativo',
    progress: 75,
    team: [
      { name: 'Ana', avatar: 'https://i.pravatar.cc/40?u=ana' },
      { name: 'João', avatar: 'https://i.pravatar.cc/40?u=joao' },
      { name: 'Maria', avatar: 'https://i.pravatar.cc/40?u=maria' },
    ],
    dueDate: '25/12/2025',
  },
  {
    id: 2,
    name: 'Campanha de Marketing Q4',
    status: 'Ativo',
    progress: 40,
    team: [
      { name: 'Carlos', avatar: 'https://i.pravatar.cc/40?u=carlos' },
      { name: 'Sofia', avatar: 'https://i.pravatar.cc/40?u=sofia' },
    ],
    dueDate: '15/12/2025',
  },
  {
    id: 3,
    name: 'Integração com API Externa',
    status: 'Em Pausa',
    progress: 20,
    team: [
      { name: 'João', avatar: 'https://i.pravatar.cc/40?u=joao' },
    ],
    dueDate: '30/11/2025',
  },
  {
    id: 4,
    name: 'Redesign do Website Principal',
    status: 'Concluído',
    progress: 100,
    team: [
      { name: 'Maria', avatar: 'https://i.pravatar.cc/40?u=maria' },
      { name 'Lia', avatar: 'https://i.pravatar.cc/40?u=lia' },
      { name: 'Pedro', avatar: 'https://i.pravatar.cc/40?u=pedro' },
    ],
    dueDate: '01/11/2025',
  },
  {
    id: 5,
    name: 'Otimização de Performance',
    status: 'Ativo',
    progress: 90,
    team: [
        { name: 'João', avatar: 'https://i.pravatar.cc/40?u=joao' },
        { name: 'Lucas', avatar: 'https://i.pravatar.cc/40?u=lucas' },
    ],
    dueDate: '10/12/2025',
  },
  {
    id: 6,
    name: 'Setup do Ambiente de Testes',
    status: 'Atrasado',
    progress: 85,
    team: [
      { name: 'Sofia', avatar: 'https://i.pravatar.cc/40?u=sofia' },
    ],
    dueDate: '05/11/2025',
  },
    {
    id: 7,
    name: 'Documentação da API',
    status: 'Ativo',
    progress: 55,
    team: [
      { name: 'Pedro', avatar: 'https://i.pravatar.cc/40?u=pedro' },
      { name: 'Lia', avatar: 'https://i.pravatar.cc/40?u=lia' },
    ],
    dueDate: '20/12/2025',
  },
  {
    id: 8,
    name: 'Migração do Banco de Dados',
    status: 'Concluído',
    progress: 100,
    team: [
      { name: 'Ana', avatar: 'https://i.pravatar.cc/40?u=ana' },
      { name: 'Lucas', avatar: 'https://i.pravatar.cc/40?u=lucas' },
    ],
    dueDate: '15/10/2025',
  },
];
