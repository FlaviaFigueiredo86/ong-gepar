import React, { useState } from 'react';

const API = import.meta.env.VITE_API_URL;

const animalInicial = {
    nome: '',
    especie: 'Cão',
    idade: '',
    sexo: 'Não informado',
    porte: 'Não informado',
    pelagem: '',
    castracao: 'Não informada',
    descricao: '',
    foto: '',
    situacao: 'Disponível'
};

export function PainelProtetores() {
    const [senha, setSenha] = useState('');
    const [acesso, setAcesso] = useState(false);
    const [credencial, setCredencial] = useState('');
    const [fichas, setFichas] = useState([]);
    const [animais, setAnimais] = useState([]);
    const [avaliando, setAvaliando] = useState(null);
    const [situacao, setSituacao] = useState('Pendente');
    const [observacoes, setObservacoes] = useState('');
    const [cadastroAberto, setCadastroAberto] = useState(false);
    const [novoAnimal, setNovoAnimal] = useState(animalInicial);
    const [editandoAnimal, setEditandoAnimal] = useState(null);
    const [mensagem, setMensagem] = useState('');

    async function requisicao(
        caminho,
        metodo = 'GET',
        dados = null,
        token = credencial
    ) {
        const resposta = await fetch(`${API}${caminho}`, {
            method: metodo,
            headers: {
                'Authorization': `Basic ${token}`,
                'Content-Type': 'application/json'
            },
            ...(dados !== null
                ? { body: JSON.stringify(dados) }
                : {})
        });

        if (resposta.status === 401) {
            throw new Error('Senha incorreta ou acesso não autorizado.');
        }

        if (!resposta.ok) {
            throw new Error('Não foi possível concluir a operação.');
        }

        if (resposta.status === 204) {
            return null;
        }

        return resposta.json();
    }

    async function entrar(e) {
        e.preventDefault();
        setMensagem('');

        try {
            const token = btoa(
                String.fromCharCode(
                    ...new TextEncoder().encode(`protetor:${senha}`)
                )
            );

            const listaFichas = await requisicao(
                '/adocoes', 'GET', null, token
            );

            const listaAnimais = await requisicao(
                '/animais', 'GET', null, token
            );

            setCredencial(token);
            setFichas(listaFichas);
            setAnimais(listaAnimais);
            setAcesso(true);
            setSenha('');

        } catch (erro) {
            setMensagem(erro.message);
        }
    }

    function sair() {
        setAcesso(false);
        setCredencial('');
        setSenha('');
        setFichas([]);
        setAnimais([]);
        setAvaliando(null);
        setObservacoes('');
        setCadastroAberto(false);
        setNovoAnimal(animalInicial);
        setMensagem('');
    }

async function cadastrarAnimal(e) {
    e.preventDefault();
    setMensagem('');

    try {
        const animal = await requisicao(
            editandoAnimal !== null
                ? `/animais/${editandoAnimal}`
                : '/animais',

            editandoAnimal !== null ? 'PUT' : 'POST',

            novoAnimal
        );

        if (editandoAnimal !== null) {
            setAnimais(lista =>
                lista.map(item =>
                    item.id === editandoAnimal
                        ? animal
                        : item
                )
            );

            setMensagem('Animal atualizado com sucesso!');
        } else {
            setAnimais(lista => [...lista, animal]);
            setMensagem('Animal cadastrado com sucesso!');
        }

        setNovoAnimal(animalInicial);
        setEditandoAnimal(null);
        setCadastroAberto(false);

    } catch (erro) {
        setMensagem(erro.message);
    }
}

function editarAnimal(animal) {
    setEditandoAnimal(animal.id);
    setNovoAnimal({ ...animalInicial, ...animal });
    setCadastroAberto(true);
    setMensagem('');

    setTimeout(() => {
        document
            .getElementById('gerenciamento-animais')
            ?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
    }, 100);
}

    async function marcarAdotado(animal) {
        if (!window.confirm(
            `Deseja marcar ${animal.nome} como adotado?`
        )) return;

        try {
            const atualizado = await requisicao(
                `/animais/${animal.id}`,
                'PUT',
                { ...animal, situacao: 'Adotado' }
            );

            setAnimais(lista =>
                lista.map(item =>
                    item.id === animal.id ? atualizado : item
                )
            );

            setMensagem('Situação do animal atualizada!');

        } catch (erro) {
            setMensagem(erro.message);
        }
    }

    function abrirAvaliacao(ficha) {
        setAvaliando(ficha.id);
        setSituacao(ficha.situacao || 'Pendente');
        setObservacoes(ficha.observacoes || '');
        setMensagem('');
    }

    async function salvarAvaliacao(id) {
        try {
            const atualizada = await requisicao(
                `/adocoes/${id}`,
                'PUT',
                { situacao, observacoes }
            );

            setFichas(lista =>
                lista.map(ficha =>
                    ficha.id === id ? atualizada : ficha
                )
            );

            setAvaliando(null);
            setMensagem('Avaliação salva com sucesso!');

        } catch (erro) {
            setMensagem(erro.message);
        }
    }

    function alterarAnimal(campo, valor) {
        setNovoAnimal(animal => ({
            ...animal,
            [campo]: valor
        }));
    }

    if (!acesso) {
        return (
            <section className="wrap section narrow">
                <h1>Área dos Protetores</h1>
                <p>Acesso exclusivo para a equipe da ONG GEPAR.</p>

                <form onSubmit={entrar}>
                    <label>
                        Senha de acesso
                        <input
                            type="password"
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                            required
                        />
                    </label>
<button className="btn" type="submit">
    Entrar
</button>
                </form>

                {mensagem && <p role="alert">{mensagem}</p>}
            </section>
        );
    }

    return (
        <section className="wrap section">
            <h1>Painel dos Protetores</h1>

            <p>Bem-vindos à área administrativa da ONG GEPAR.</p>

            <button className="btn" onClick={sair}>
                Sair do painel
            </button>

            {mensagem && <p role="status">{mensagem}</p>}

            <div className="card">
                <h2>Fichas de adoção</h2>

                <p>
                    Consulte os interessados e avalie cada solicitação.
                </p>

                <p>
                    <strong>Total de solicitações:</strong> {fichas.length}
                </p>

                {fichas.length === 0 && (
                    <p>Nenhuma solicitação recebida.</p>
                )}

                {fichas.map(ficha => (
                    <article className="card" key={ficha.id}>
                        <h3>Ficha de adoção nº {ficha.id}</h3>

                        <p><strong>Interessado:</strong> {ficha.nome}</p>

                        <p><strong>WhatsApp:</strong> {ficha.telefone}</p>

                        <p>
                            <strong>Animal procurado:</strong>{' '}
                            {ficha.animalPreferido}
                        </p>

                        {ficha.animalId && (
                            <p>
                                <strong>Animal escolhido:</strong>{' '}
                                {animais.find(a =>
                                    a.id === ficha.animalId
                                )?.nome || `Animal nº ${ficha.animalId}`}
                            </p>
                        )}

                        <p>
                            <strong>Maior de 18 anos:</strong>{' '}
                            {ficha.maiorIdade ? 'Sim' : 'Não'}
                        </p>

                        <p>
                            <strong>Moradia:</strong> {ficha.moradia}
                        </p>

                        <p>
                            <strong>Família e imóvel:</strong> {ficha.familia}
                        </p>

                        <p>
                            <strong>Rotina de cuidados:</strong> {ficha.rotina}
                        </p>

                        <p>
                            <strong>Leu o guia:</strong>{' '}
                            {ficha.leuGuia ? 'Sim' : 'Não'}
                        </p>

                        <p>
                            <strong>Classificação:</strong>{' '}
                            {ficha.classificacao}
                        </p>

                        <p>
                            <strong>Situação:</strong> {ficha.situacao}
                        </p>

                        <p>
                            <strong>Data de envio:</strong>{' '}
                            {new Date(ficha.dataEnvio)
                                .toLocaleString('pt-BR')}
                        </p>

                        {ficha.observacoes && (
                            <p>
                                <strong>Observações:</strong>{' '}
                                {ficha.observacoes}
                            </p>
                        )}

                        <button
                            className="btn"
                            type="button"
                            onClick={() =>
                                avaliando === ficha.id
                                    ? setAvaliando(null)
                                    : abrirAvaliacao(ficha)
                            }
                        >
                            {avaliando === ficha.id
                                ? 'Fechar avaliação'
                                : 'Avaliar ficha'}
                        </button>

                        {avaliando === ficha.id && (
                            <div className="avaliacao">
                                <h3>Avaliação dos protetores</h3>

                                <label>
                                    Situação da adoção
                                    <select
                                        value={situacao}
                                        onChange={e =>
                                            setSituacao(e.target.value)
                                        }
                                    >
                                        <option>Pendente</option>
                                        <option>Em análise</option>
                                        <option>Aprovada</option>
                                        <option>Não aprovada</option>
                                    </select>
                                </label>

                                <label>
                                    Observações da equipe
                                    <textarea
                                        rows="4"
                                        value={observacoes}
                                        onChange={e =>
                                            setObservacoes(e.target.value)
                                        }
                                    />
                                </label>

                                <button
                                    className="btn"
                                    type="button"
                                    onClick={() =>
                                        salvarAvaliacao(ficha.id)
                                    }
                                >
                                    Salvar avaliação
                                </button>
                            </div>
                        )}
                    </article>
                ))}
            </div>
<div className="card" id="gerenciamento-animais">
    <h2>Gerenciamento de animais</h2>
                <button
                    className="btn"
                  onClick={() => {
    setCadastroAberto(!cadastroAberto);
    setEditandoAnimal(null);
    setNovoAnimal(animalInicial);
}}
                >
                    {cadastroAberto
                        ? 'Fechar cadastro'
                        : 'Cadastrar animal'}
                </button>

                {cadastroAberto && (
    <form onSubmit={cadastrarAnimal}>
        <h3>
            {editandoAnimal !== null
                ? 'Editar animal'
                : 'Cadastrar novo animal'}
        </h3>
                        <label>
                            Nome do animal
                            <input
                                value={novoAnimal.nome}
                                onChange={e =>
                                    alterarAnimal('nome', e.target.value)
                                }
                                required
                            />
                        </label>

                        <label>
                            Espécie
                            <select
                                value={novoAnimal.especie}
                                onChange={e =>
                                    alterarAnimal('especie', e.target.value)
                                }
                            >
                                <option>Cão</option>
                                <option>Gato</option>
                            </select>
                        </label>

                        <label>
                            Idade
                            <input
                                value={novoAnimal.idade}
                                onChange={e =>
                                    alterarAnimal('idade', e.target.value)
                                }
                                placeholder="Ex.: 2 anos"
                                required
                            />
                        </label>

                        <label>
                            Sexo
                            <select
                                value={novoAnimal.sexo}
                                onChange={e =>
                                    alterarAnimal('sexo', e.target.value)
                                }
                            >
                                <option>Não informado</option>
                                <option>Macho</option>
                                <option>Fêmea</option>
                            </select>
                        </label>

                        <label>
                            Porte
                            <select
                                value={novoAnimal.porte}
                                onChange={e =>
                                    alterarAnimal('porte', e.target.value)
                                }
                            >
                                <option>Não informado</option>
                                <option>Pequeno</option>
                                <option>Médio</option>
                                <option>Grande</option>
                            </select>
                        </label>

                        <label>
                            Pelagem
                            <input
                                value={novoAnimal.pelagem}
                                onChange={e =>
                                    alterarAnimal('pelagem', e.target.value)
                                }
                            />
                        </label>

                        <label>
                            Castração
                            <select
                                value={novoAnimal.castracao}
                                onChange={e =>
                                    alterarAnimal('castracao', e.target.value)
                                }
                            >
                                <option>Não informada</option>
                                <option>Castrado</option>
                                <option>Não castrado</option>
                                <option>Filhote</option>
                            </select>
                        </label>

                        <label>
                            Descrição
                            <textarea
                                rows="4"
                                value={novoAnimal.descricao}
                                onChange={e =>
                                    alterarAnimal('descricao', e.target.value)
                                }
                            />
                        </label>

                        <label>
                            Foto do animal
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={e => {
                                    const arquivo = e.target.files[0];

                                    if (!arquivo) return;

                                    if (arquivo.size > 2000000) {
                                        setMensagem('Escolha uma foto de até 2 MB.');
                                        e.target.value = '';
                                        alterarAnimal('foto', '');
                                        return;
                                    }

                                    const leitor = new FileReader();

                                    leitor.onload = () =>
                                        alterarAnimal('foto', leitor.result);

                                    leitor.readAsDataURL(arquivo);
                                }}
                            />
                        </label>

                        {novoAnimal.foto && (
                            <img
                                src={novoAnimal.foto}
                                alt="Prévia do animal"
                                style={{
                                    width: '180px',
                                    height: '150px',
                                    objectFit: 'cover',
                                    borderRadius: '12px'
                                }}
                            />
                        )}

                        <button className="btn" type="submit">
                            Salvar animal
                        </button>
                    </form>
                )}
            </div>

            <div className="card">
    <h2>Animais cadastrados ({animais.length})</h2>

    <div className="grid-animais-protetores">

    {animais.map(animal => (
                    <article className="card" key={animal.id}>
                        <h3>{animal.nome}</h3>

                        {animal.foto && (
                            <img
                                src={animal.foto}
                                alt={animal.nome}
                                style={{
                                    width: '150px',
                                    height: '130px',
                                    objectFit: 'contain',
                                    borderRadius: '12px'
                                }}
                            />
                        )}

                        <p><strong>Espécie:</strong> {animal.especie}</p>
                        <p><strong>Idade:</strong> {animal.idade}</p>
                        <p><strong>Sexo:</strong> {animal.sexo}</p>
                        <p><strong>Porte:</strong> {animal.porte}</p>
                        <p><strong>Situação:</strong> {animal.situacao}</p>

                        <button
                         className="btn"
                         type="button"
                         onClick={() => editarAnimal(animal)}
                        >
                        Editar animal
                        </button>
                        {animal.situacao !== 'Adotado' && (
                            <button
                                className="btn"
                                type="button"
                                onClick={() => marcarAdotado(animal)}
                            >
                                Marcar como adotado
                            </button>
                        )}
                    </article>
                         ))}
                </div>
            </div>
        </section>
    );
}