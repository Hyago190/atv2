const button = document.querySelector("button")
const input = document.getElementById("preco")
const input2 = document.getElementById("pago")
const input3 = document.getElementById("quantidade")
const paragrafoResultado = document.getElementById("resultado")
const paragrafoResultado2 = document.getElementById("resultado2")

button.addEventListener("click", calcularFatura)

function calcularFatura() {
    const preco = input.valueAsNumber
    const pago = input2.valueAsNumber
    const quant = input3.valueAsNumber


    if (input.value === "") {
        alert("Digite um valor válido!")
        return
    }

    const fatura = preco*quant
    const troco = pago-fatura
    if(fatura>pago){
        alert("Dinheiro insuficiente!")
        alert("Falta: "+(fatura-pago)+" real")
    }else if(preco>0 && quant>0 && pago>0){
        const faturaConvertidaEmReais2 = troco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        paragrafoResultado2.textContent = `Troco: ${faturaConvertidaEmReais2}`
    }else{
        alert("Produto negativo ainda não ta existindo, ta lok")
    }
    
    const faturaConvertidaEmReais = fatura.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    paragrafoResultado.textContent = `Valor Total: ${faturaConvertidaEmReais}`

    // paragrafoResultado.textContent = minutos <= 100 ? "Fatura: R$ 50,00" : "Fatura: " + ((minutos - 100) * 2 + 50).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}   

