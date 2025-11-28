import type { ButtonProps } from "./typage/type"

export default function Button ({text, className}:ButtonProps){
    return(
      <div>
          <button className={className}>{text}</button>
      </div>
   
    )
}