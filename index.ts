export function soma(number1: number, number2: number) {
    if (typeof number1 !== "number" && typeof number2 !== "number") {
        return "Me envie números!"
    }

    if (typeof number1 === "undefined") {
        return "Me envie números!"
    }

    const soma = number1 + number2
    return soma
}

export function fibonacci(quantity: number) {
    if (quantity === 0) {
        return []
    }

    if (quantity === 1) {
        return [1]
    }

    if (quantity < 0) {
        return "Me dê um número positivo!";
    }

    if (quantity % 1) {
        return "Me dê um número inteiro!";
    }

    if (quantity > 50) {
        return "Me dê um número menor ou igual a 50"
    }

    const sequencia = [1, 1];
    for (let i = 2; i < quantity; i++) {
        sequencia.push(sequencia[i - 1]! + sequencia[i - 2]!);
    }
    return sequencia;
}


export function media(number1: number, number2: number) {
    return (number1 + number2) / 2
}

export function ehPar(numero: number) {
    if (numero === Infinity) {
        return "Me passe um número finito"
    }

    if (numero % 2 === 0) {
        return true
    }

    if (numero % 2 !== 0) {
        return false
    }
}

export function maior(numero1: number, numero2: number) {
    if (numero1 > numero2) {
        return numero1
    }

    if (numero1 < numero2) {
        return numero2
    }

    if (numero1 === numero2) {
        return "Números iguais"
    }
}

export function menor(numero1: number, numero2: number) {
    if (numero1 < numero2) {
        return numero1
    }

    if (numero1 > numero2) {
        return numero2
    }

    if (numero1 === numero2) {
        return "Números iguais"
    }
}

export function aprovado(nota: number) {
    if (nota < 0) {
        return "Me dê uma nota positiva"
    }
    
    if (nota > 10) {
        return "Me dê uma nota válida"
    }

    if (nota >= 0 && nota < 7) {
        return "Reprovado"
    }

    if (nota >= 7) {
        return "Aprovado"
    }
}

export function categoriaIdade(idade: number) {
    if (idade % 1) {
        return "Me dê uma idade inteira"
    }

    if (idade >= 0 && idade <= 2) {
        return "Bebê"
    }

    if (idade >= 3 && idade <= 12) {
        return "Criança"
    }

    if (idade >= 13 && idade <= 17) {
        return "Adolescente"
    }

    if (idade >= 18 && idade <= 59) {
        return "Adulto"
    }

    if (idade >= 60 && idade <= 110) {
        return "Idoso"
    }

    if (idade >= 111) {
        return "Defunto"
    }

    if (idade < 0) {
        return "Me dê uma idade positiva"
    }
}

export function contarCaracteres(texto: string, letra: string) {
    if (letra.length > 1) {
        return "Me dê um caracter para verificar a quantidade"
    }

    let cont = 0
    for (let i = 0; i < texto.length; i++) {
        if (letra === texto[i]) {
            cont = cont + 1
        }
    }
    return cont
}

export function inverter(texto: string) {
    if (texto.length === 1) {
        return "Me dê uma string com no mínimo 2 caracteres"
    }

    if (texto.length === 0) {
        return "Me dê uma string"
    }

    const invert = texto.split("").reverse().join("")
    return invert
}

export function contarVogais(texto: string) {
    if (texto.length === 0) {
        return 0
    }

    let lista = "AEIOUaeiouáéíóúâêîôûàèìòùãõÁÉÍÓÚÂÊÎÔÛÀÈÌÒÙÃÕ"
    let cont = 0
    
    for (let i = 0; i < texto.length; i++) {
        if (lista.includes(texto[i]!)) {
            cont = cont + 1
        }
    }
    return cont
}

export function somatorio(numeros: number[]) {
    let soma = 0
    for (let i = 0; i < numeros.length; i++) {
        soma = soma + numeros[i]!
    }
    return soma
}

export function maiorDaLista(numeros: number[]) {
    if (numeros.length === 0) {
        return "Me dê números"
    }

    let maior = numeros[0]
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i]! > maior!) {
            maior = numeros[i]
        }
    }
    return maior
}

export function mediaDaLista(numeros: number[]) {
    if (numeros.length === 0) {
        return "Me dê números"
    }

    let mediaL = 0
    for (let i = 0; i < numeros.length; i++) {
        mediaL = mediaL + numeros[i]!
    }
    return Number((mediaL / numeros.length).toFixed(10))
}

export function contagemRegressiva(quantidade: number)
    {if (quantidade < 0) {
        return "Me dê um número positivo"
    }

    if (quantidade % 1) {
        return "Me dê um número inteiro"
    }

    const resposta = []

    while (quantidade > -1) {
        resposta.push(quantidade)
        quantidade = quantidade - 1
    }
    return resposta
}

export function fatorial(numero: number) {
    if (numero > 170) {
        return "Me dê um número menor ou igual a 170"
    }

    if (numero < 0) {
        return "Me dê um número maior ou igual a 0"
    }

    if (numero % 1) {
        return "Me dê um número inteiro"
    }

    let nume = 1
    for (let i = 1; i < numero+1; i++) {
        nume = nume * i
    }
    return nume
}

export function ehPalindromo(texto: string) {
    if (texto.length === 0) {
        return "Me dê uma palavra para verificar"
    }

    const palindromo = texto.split("").reverse().join("");
    const palindromoF = palindromo.replaceAll(" ", "");
    const textoF = texto.replaceAll(" ", "");
    return palindromoF.toLowerCase() === textoF.toLowerCase()
}

export function ehPrimo(numero: number) {
    if (numero < 0) {
        return "Me dê um número maior ou igual a 0"
    }

    if (numero % 1) {
        return "Me dê um número inteiro"
    }

    let primo = 0
    for (let i = 1; i < numero+1; i++) {
        if (numero % i === 0) {
            primo = primo + 1
        }
    }
    if (primo === 2) {
        return true
    } else {
        return false
    }
}

export function removerDuplicados(texto: string) {
    if (texto.length === 0) {
        return "Me dê caracteres"
    }

    let textoN = ""
    for (let i = 0; i < texto.length; i++) {
        if (textoN.includes(texto[i]!) === false) {
            textoN = textoN + texto[i]
        }
    }
    return textoN.replaceAll(" ", "")
}

export function ordemAlfabetica(texto: string) {
    if (texto.length === 0) {
        return "Me dê caracteres"
    }

    let ABC = texto.toLowerCase().replaceAll(" ", "").split("")
    ABC = ABC.sort((a, b) => a.localeCompare(b))
    return ABC.join("")

}

export function contarPalavras(texto: string) {
    const palavra = texto.split(" ")
    const palavraF = palavra.filter((value) => value  !== "");
    return palavraF.length
}
