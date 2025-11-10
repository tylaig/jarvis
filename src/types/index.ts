export interface Project {
  id: number;
  name: string;
  status: 'Ativo' | 'Em Pausa' | 'Concluído' | 'Atrasado';
  progress: number;
  team: { name: string; avatar: string }[];
  dueDate: string;
}
