class Cliente{
    #cpf
    constructor(nome,cpf,endereco){
        this.nome = nome
        this.endereco = endereco
        this.#cpf = cpf
        this.telefones = new Set()
    }
 
    get pegaCpf(){
        return this.#cpf
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }
}
 
class Telefone{
    constructor(ddd,numero){
        this.ddd = ddd
        this.numero = numero
    }
}
 
class Endereco{
    constructor(estado,cidade,rua,numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }
}
 
class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }
 
    get pegarCnpj(){
        return this.#cnpj
    }
 
    #colocarMaiusculo(texto){
        return texto.toUpperCase()
    }
 
    #colocarMinusculo(texto){
        return texto.toLowerCase()
    }

    detalhes(){
        let d = '\nRazão Social: ' + this.razaoSocial + '\nNome Fantasia: ' + this.nomeFantasia + '\n------------'
        
        for (let cli of this.clientes){
           d = d + '\nNome: ' + cli.nome + '\nEstado: ' + cli.endereco.estado + ' Cidade: ' + cli.endereco.cidade
            + ' Rua: ' + cli.endereco.rua + ' Número: ' + cli.endereco.numero + '\n'
            for (let tel of cli.telefones){
                d = d + 'DDD: ' + tel.ddd + ' Número: ' + tel.numero + '\n'
            }   
        }

        return d
    }
}
 
// criando os endereços dos clientes
let end_cli1 = new Endereco('SP','São José dos Campos', 'rua', '10')
let end_cli2 = new Endereco('SP','São Paulo', 'rua', '35')
let end_cli3 = new Endereco('SP','Santos', 'rua', '12')
let end_cli4 = new Endereco('SP','Ubatuba', 'rua', '30')
let end_cli5 = new Endereco('SP','São José dos Campos', 'rua', '200')
 
// criando os clientes
let cli1 = new Cliente('ana','123456789-08',end_cli1)
let cli2 = new Cliente('lais','098765432-98',end_cli2)
let cli3 = new Cliente('pedro','435256798-52',end_cli3)
let cli4 = new Cliente('paula','258963147-10',end_cli4)
let cli5 = new Cliente('mario','159753684-02',end_cli5)

// criando e adicionando os telefones dos clientes
let tel1_cli1 = new Telefone('12', '958746322')
let tel2_cli1 = new Telefone('11', '112235598')
cli1.telefones.add(tel1_cli1)
cli1.telefones.add(tel2_cli1)
 
let tel1_cli2 = new Telefone('12', '956847325')
let tel2_cli2 = new Telefone('12', '958746311')
cli2.telefones.add(tel1_cli2)
cli2.telefones.add(tel2_cli2)
 
let tel1_cli3 = new Telefone('12', '951596322')
let tel2_cli3 = new Telefone('12', '164746322')
cli3.telefones.add(tel1_cli3)
cli3.telefones.add(tel2_cli3)
 
let tel1_cli4 = new Telefone('12', '789636322')
let tel2_cli4 = new Telefone('12', '456235555')
cli4.telefones.add(tel1_cli4)
cli4.telefones.add(tel2_cli4)
 
let tel1_cli5 = new Telefone('12', '111112222')
let tel2_cli5 = new Telefone('12', '333344488')
cli5.telefones.add(tel1_cli5)
cli5.telefones.add(tel2_cli5)

// mostrando os clientes
console.log('\nCliente 1:')
console.log(cli1)
 
console.log('\nCliente 2:')
console.log(cli2)
 
console.log('\nCliente 3:')
console.log(cli3)
 
console.log('\nCliente 4:')
console.log(cli4)
 
console.log('\nCliente 5:')
console.log(cli5)
 
// criando o endereço da empresa
let endereco = new Endereco('SP', 'sao jose dos campos', 'teste', '10')

// criando o telefone da empresa
let tel1 = new Telefone('12', '99999999999')
let tel2 = new Telefone('11', '88888888888')
 
// criando a empresa
let empresa = new Empresa('teste ltda', 'teste', '1111111', endereco)

// adicionando os clientes na empresa
empresa.telefones.add(tel1)
empresa.telefones.add(tel2)
empresa.clientes.add(cli1)
empresa.clientes.add(cli2)
empresa.clientes.add(cli3)
empresa.clientes.add(cli4)
empresa.clientes.add(cli5)
 
// mostrando a empresa
console.log('\nEmpresa')
console.log(empresa)
 
// mostrando os detalhes da empresa
console.log('\nEmpresa detalhes')
console.log(empresa.detalhes())