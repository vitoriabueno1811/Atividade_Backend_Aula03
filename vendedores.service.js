let funcionarios = require("./mockup.vendedores");

const cadastrar = (matricula, nome, salario, comissao) => {
    let funcionario = {
        matricula,
        nome,
        salario,
        comissao
    };

    funcionarios.push(funcionario);
};

const listar = () => {
    funcionarios.forEach((funcionario, indice) => {
        console.log(indice, funcionario);
    });
};


const buscar = (busca) => {
    let resultado = funcionarios.filter((funcionario) => {
        return funcionario.matricula.toString().toLowerCase().includes(busca.toString().toLowerCase())
               funcionario.nome.toLowerCase().includes(busca.toLowerCase());
    });

    console.log(resultado);
};


const excluir = (matricula) => {
    const indice = funcionarios.findIndex(
        funcionario => funcionario.matricula == matricula
    );

    if (indice !== -1) {
        funcionarios.splice(indice, 1);
        console.log("Funcionário excluído com sucesso!");
    } else {
        console.log("Funcionário não encontrado!");
    }
};

cadastrar(10, "Breno Frazao", 1500, 0.5);

listar();

buscar("10");      
buscar("Breno"); 
excluir(10);      

listar();