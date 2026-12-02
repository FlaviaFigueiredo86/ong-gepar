import React, { useState } from 'react';

export function PainelProtetores() {
	const [senha, setSenha] = useState('');
	const [acesso, setAcesso] = useState(false);
const [avaliando, setAvaliando] = useState(false);
const [situacao, setSituacao] = useState('Em análise');
const [observacoes, setObservacoes] = useState('');
const [avaliacaoSalva, setAvaliacaoSalva] = useState(false);	
const [registroAvaliacao, setRegistroAvaliacao] = useState(null);
// Gerenciamento dos animais
const [animais, setAnimais] = useState([]);
const [cadastroAberto, setCadastroAberto] = useState(false);

const [novoAnimal, setNovoAnimal] = useState({
    nome: '',
    especie: 'Cachorro',
    idade: '',
    sexo: 'Não informado',
    porte: 'Não informado',
    descricao: '',
    foto: '',
    situacao: 'Disponível'
});
function entrar(e) {
		e.preventDefault();

		if (senha === 'gepar2026') {
			setAcesso(true);
		} else {
			alert('Senha incorreta. Tente novamente.');
		}
	}
function cadastrarAnimal(e) {
    e.preventDefault();

    const animal = {
        ...novoAnimal,
        id: Date.now()
    };

    setAnimais((lista) => [...lista, animal]);

    setNovoAnimal({
        nome: '',
        especie: 'Cachorro',
        idade: '',
        sexo: 'Não informado',
        porte: 'Não informado',
        descricao: '',
        foto: '',
        situacao: 'Disponível'
    });

    setCadastroAberto(false);

    alert('Animal cadastrado com sucesso!');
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
							onChange={(e) => setSenha(e.target.value)}
							required
						/>
					</label>

					<button className="btn" type="submit">
						Entrar
					</button>
				</form>
			</section>
		);
	}


return (
    <section className="wrap section">
        <h1>Painel dos Protetores</h1>

        <p>
            Bem-vindos à área de avaliação das fichas de adoção.
        </p>
<div className="card">
    <h2>Gerenciamento de animais</h2>

    <p>
        Cadastre os animais resgatados e atualize sua situação para adoção.
    </p>

    <button
        className="btn"
        type="button"
        onClick={() => setCadastroAberto(!cadastroAberto)}
    >
        {cadastroAberto ? 'Fechar cadastro' : 'Cadastrar animal'}
    </button>

    {cadastroAberto && (
        <form onSubmit={cadastrarAnimal}>
            <label>
                Nome do animal
                <input
                    value={novoAnimal.nome}
                    onChange={(e) => setNovoAnimal({
                        ...novoAnimal,
                        nome: e.target.value
                    })}
                    required
                />
            </label>

            <label>
                Espécie
                <select
                    value={novoAnimal.especie}
                    onChange={(e) => setNovoAnimal({
                        ...novoAnimal,
                        especie: e.target.value
                    })}
                >
                    <option>Cachorro</option>
                    <option>Gato</option>
                </select>
            </label>

            <label>
                Idade
                <input
                    value={novoAnimal.idade}
                    onChange={(e) => setNovoAnimal({
                        ...novoAnimal,
                        idade: e.target.value
                    })}
                    placeholder="Ex.: 2 anos"
                />
            </label>

            <label>
                Descrição
                <textarea
                    value={novoAnimal.descricao}
                    onChange={(e) => setNovoAnimal({
                        ...novoAnimal,
                        descricao: e.target.value
                    })}
                    rows="3"
                />
            </label>
<label>
    Foto do animal
    <input
        type="file"
        accept="image/*"
        onChange={(e) => {
            const arquivo = e.target.files[0];

            if (arquivo) {
                const leitor = new FileReader();

                leitor.onload = () => {
                    setNovoAnimal({
                        ...novoAnimal,
                        foto: leitor.result
                    });
                };

                leitor.readAsDataURL(arquivo);
            }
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

{animais.length > 0 && (
    <div className="card">
        <h2>Animais cadastrados</h2>

        {animais.map((animal) => (
            <article className="card" key={animal.id}>
                <h3>{animal.nome}</h3>
                <p><strong>Espécie:</strong> {animal.especie}</p>
                <p><strong>Idade:</strong> {animal.idade || 'Não informada'}</p>
                <p><strong>Situação:</strong> {animal.situacao}</p>

                {animal.situacao !== 'Adotado' && (
                    <button
                        className="btn"
                        type="button"
                        onClick={() => {
                            setAnimais((lista) =>
                                lista.map((item) =>
                                    item.id === animal.id
                                        ? { ...item, situacao: 'Adotado' }
                                        : item
                                )
                            );
                        }}
                    >
                        Marcar como adotado
                    </button>
                )}
            </article>
        ))}
    </div>
)}

        <div className="card">
            <h2>Fichas de adoção</h2>
            <p>Consulte os interessados e avalie cada solicitação.</p>

            <article className="card">
                <h3>Ficha de demonstração</h3>

                <p><strong>Interessado:</strong> Maria da Silva</p>
                <p><strong>Animal:</strong> Cachorro</p>
                <p><strong>WhatsApp:</strong> (51) 99999-9999</p>

                <p>
                    <strong>Classificação:</strong> Perfil compatível
                </p>

                <p>
                    <strong>Situação:</strong> Em análise
                </p>

                <p>
                    <em>
                        Exemplo fictício para visualizar o funcionamento
                        do painel. Não representa uma ficha real.
                    </em>
                </p>
                <button
    className="btn"
    type="button"
    onClick={() => setAvaliando(!avaliando)}
>
    {avaliando ? 'Fechar avaliação' : 'Avaliar ficha'}
</button>
{avaliando && (
    <div className="avaliacao">
        <h3>Avaliação dos protetores</h3>

        <label>
            Situação da adoção
            <select
                value={situacao}
                onChange={(e) => setSituacao(e.target.value)}
            >
                <option value="Em análise">Em análise</option>
                <option value="Aprovada">Aprovada</option>
                <option value="Não aprovada">Não aprovada</option>
            </select>
        </label>

        <label>
            Observações da equipe
            <textarea
                rows="4"
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Registre aqui os pontos importantes da avaliação..."
            />
        </label>

        <p>
            <strong>Situação selecionada:</strong> {situacao}
        <button
    className="btn"
    type="button"
    onClick={() => setAvaliacaoSalva(true)}
>
    Salvar avaliação
</button>

{avaliacaoSalva && (
    <p role="status">
        Avaliação registrada nesta demonstração!
    </p>
)}
        </p>
    </div>
)}
            </article>
        </div>
    </section>
);

}
