import { typedef } from "bycontract";

typedef("CobrancaEstacionamento", {
    calcularCobranca: "number",
});

export function precisaPagar(obj){
    return ('calcularCobranca' in obj)
}
