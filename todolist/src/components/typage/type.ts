export interface ButtonProps {
  text: string;
  className: string;
}

export type liste = {
  todo: tableau;
};

export interface tableau {
  text: string;
  isComplete: boolean;
}
export type Add = {
  addTodo: string;
};
