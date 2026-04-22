import { useState, useEffect, useRef } from 'react';
import { Pedometer } from 'expo-sensors';

// hook que lê os passos do celular. 
//useRef é um lugar que fica armazenado valores que não "somem" quando a tela atualiza e nem fazem a tela atualizar.

export default function usePedometer() {
  
  // passos guarda o número de passos "cru". Esse valor vem direto do sensor (pode ter erros/variações) 
  const [passos, setPassos] = useState(0);

  // passosFiltrados guarda os passos depois de "tratados". Aqui a gente tenta deixar o valor mais estável (menos erro) 
  const [passosFiltrados, setPassosFiltrados] = useState(0);

  //usamos historico pra guardar os últimos valores recebidos 
  const historico = useRef([]);

  // 🟡 NOVO:
  // Guarda o último valor total de passos para conseguirmos calcular a diferença entre leituras
  const ultimoValor = useRef(0);

  // Esse array serve para guardar os valores que vamos usar pra fazer a média. Ex: 5 últimos valores.
  const tamanhoFiltro = 5;

  //useEffect exeuta algo logo depois que a tela inicia. O [] significa: executa só UMA VEZ (quando inicia)
  useEffect(() => {
    let subscription = null;

    // 🟡 isAvailableAsync:
    // Verifica se o celular tem pedômetro.
    // "Async" = demora um pouquinho e retorna depois (não é instantâneo)
    // O .then pega o resultado quando estiver pronto
    Pedometer.isAvailableAsync()
      .then((isAvailable) => {
        if (!isAvailable) {
          console.warn('Pedômetro não disponível');
          return;
        }

        //se tiver disponivel o app começa a ler os passos em tempo real. O watchStepCount é tipo um "ouvinte" que fica esperando o sensor mandar um valor novo.
        subscription = Pedometer.watchStepCount((result) => {
          const novoPasso = result.steps;

          //variavel local que guarda o valor direto (sem filtro)
          setPassos(novoPasso);

          // 🟡 IMPORTANTE:
          // O sensor retorna o TOTAL de passos acumulados, não os passos novos.
          // Então precisamos calcular quantos passos foram dados desde a última leitura.
          const diferenca = novoPasso - ultimoValor.current;

          // Atualiza o valor anterior para a próxima leitura
          ultimoValor.current = novoPasso;

          //Agora começa o TRATAMENTO dos dados.
          // Adicionamos a DIFERENÇA (passos novos), e não o total
          historico.current.push(diferenca);

          // Se tiver mais que 5 valores, remove o mais antigo. Isso mantém só os últimos dados
          if (historico.current.length > tamanhoFiltro) {
            historico.current.shift();
          }
          
          //Aqui fazemos a MÉDIA dos valores 
          // Isso serve pra tirar "ruído" (erros do sensor) 

          // 🟡 faz a conta de média:
          // 1. Soma todos os valores do array
          // 2. Divide pela quantidade de valores

          // Exemplo agora correto:
          // [1, 2, 1, 3]
          // soma = 7
          // quantidade = 4
          // média = 1.75
          
          const soma = historico.current.reduce((a, b) => a + b, 0);

          //aqui ele faz a media.
          const media = soma / historico.current.length;

          //Math.round arredonda o número
          setPassosFiltrados(Math.round(media));
        });
      })
      .catch((error) => {
        console.warn('Erro ao verificar pedômetro:', error);
      });

      //Quando sair da tela, para de escutar o sensor 
      // Isso evita gastar bateria à toa 
    return () => {
      if (subscription && subscription.remove) {
        subscription.remove();
      }
    };
  }, []);
       // Executa só uma vez quando o app inicia 
       // Retorna os dois valores
  return { passos, passosFiltrados };
}