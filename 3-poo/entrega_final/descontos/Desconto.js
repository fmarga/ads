import { typedef } from "bycontract";

typedef("Desconto", {
    aplicarDesconto: "number",
})

export function temDesconto(obj){
    return ('aplicarDesconto' in obj)
}
