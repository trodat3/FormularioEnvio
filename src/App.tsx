import { useState } from 'react';
import './App.css';
import axios from 'axios';

interface DadosFormulario {
  nome: string;
  link: string;
  turma: string;
}

function App() {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  
    if (!nome || !link || !turma){
      alert('Por favor, preencha todos os dados');
      return;
    }

    setEnviando(true);

    const dadosParaEnviar: DadosFormulario = {
      nome: nome,
      link: link,
      turma: turma,
    };

    try{
      const response = await axios.post(API_URL, dadosParaEnviar);
      alert('Projeto enviado com sucesso!');
      console.log('Resposta do servidor:', response.data);

      setNome('');
      setLink('');
      setTurma('');
    } catch (error) {
      console.error('Houve erro ao enviar o formulário:', error);
      alert('Ocorrreu um erro ao enviar os dados. Verifique o console para mais informações');
    } finally {
      setEnviando(false);
    }
  }

  const API_URL = 'https://server-for-forms-zqx1.onrender.com/submit'
  const [nome, setNome] = useState<string>('');
  const [link, setLink] = useState<string>('');
  const [turma, setTurma] = useState<string>('');
  const [enviando, setEnviando] = useState<boolean>(false);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nome">Nome do Aluno:</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNome(e.target.value)}
            disabled={enviando}
          />
        </div>
        <div>
          <label htmlFor="link">Link do Repositório:</label>
          <input
            type="text"
            id="link"
            value={link}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLink(e.target.value)}
            disabled={enviando}
          />
        </div>
        <div>
          <label htmlFor="turma">Turma:</label>
          <input
            type="text"
            id="turma"
            value={turma}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTurma(e.target.value)}
            disabled={enviando}
          />
        </div>
        <button type="submit" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Enviar Projeto'}
        </button>
      </form>
    </div>
  );
};

export default App
