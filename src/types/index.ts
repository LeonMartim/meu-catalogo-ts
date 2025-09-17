// Animal
export interface Animal {
  id: string;
  nome: string;
  especie: string;
  imagem: string;
}

// Livro
export interface Livro {
  id: string;
  titulo: string;
  autor: string;
  ano: number;
  capa: string;
}

// Pessoa
export interface Pessoa {
  id: string;
  nome: string;
  nascimento: string;
  area: string;
  foto: string;
}

// União (pode ser qualquer um dos três)
export type DataItem = Animal | Livro | Pessoa;
