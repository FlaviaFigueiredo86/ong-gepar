import React, { useState } from 'react';

export function PainelProtetores() {
	const [senha, setSenha] = useState('');
	const [acesso, setAcesso] = useState(false);
const [avaliando, setAvaliando] = useState(false);
const [situacao, setSituacao] = useState('Em análise');
const [observacoes, setObservacoes] = useState('');
const [avaliacaoSalva, setAvaliacaoSalva] = useState(false);	
const [registroAvaliacao, setRegistroAvaliacao] = useState(null);
function entrar(e) {
		e.preventDefault();

		if (senha === 'gepar2026') {
			setAcesso(true);
		} else {
			alert('Senha incorreta. Tente novamente.');
		}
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
