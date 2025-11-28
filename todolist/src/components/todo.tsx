import Button from "./Boutton";
import type { liste } from "./typage/type";

export default function Todo({ todo } :liste) {
  console.log(todo.text);
  
  return (
    <div className="flex items-center justify-between border p-2 w-[500px] rounded-lg bg-white ">
      {todo.text}
      <div className="flex gap-2 ">
        <Button
          className={" px-6 py-3 bg-green-600 rounded-4xl "}
          text={"Terminé"}
        />
        <Button
          className={"px-6 py-3 bg-red-600 rounded-4xl "}
          text={"Supprimé"}
        />
      </div>
    </div>
  );
}
