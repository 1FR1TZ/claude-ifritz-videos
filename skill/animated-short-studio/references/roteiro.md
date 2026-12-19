# Ideias, gancho, roteiro e texto para o TTS

Os valores (tamanho do roteiro, instrução da voz) estão em `padrao-de-qualidade.md`, Parte 1.2. Os erros de
roteiro são a família H do mesmo documento.

## Ideias (sempre 10, numeradas)
Cada ideia traz:
- **Título** de 5 a 8 palavras, curioso e direto.
- **Gancho falado:** a primeira frase, uma afirmação absurda dita como fato ("Quem desenhou esse quadro ganhou o
  preço de uma coxinha").
- **Reviravolta ou recompensa** em uma linha.
- **2 ou 3 momentos visuais** fortes (queda, revelação, perseguição, comparação).
- **Classificação:** fato documentado, teoria, opinião, relato controverso ou lenda.

O que faz uma boa ideia para o formato:
- **História que se mostra:** causa e efeito físico, com um personagem comum, um conflito que cresce e uma virada
  no final.
- **Viável no motor:** cenário montável com formas simples, kits 3D e personagens em cartão.
- **Variedade entre as 10:** personagens, bastidores, mistérios, diferenças entre versões, números, rankings,
  acontecimentos recentes.
- **"Punch":** ganchos que prendem no primeiro segundo, com comparações próximas do público brasileiro (valores em
  reais, coisas do dia a dia) em vez de números abstratos ou em dólar.
- **Fatos pesquisados antes:** boato viral não vira fato ("dizem que…", "a lenda conta…").

## Estrutura do roteiro
1. **Gancho (0–2 s):** pergunta, afirmação forte, paradoxo ou promessa. Sem saudação.
2. **Contexto** em 1 ou 2 frases: quem, onde, quando e o detalhe que importa, sem entregar a resposta.
3. **Escalada:** 2 a 4 momentos, cada um mais interessante; consequências, obstáculos, comparações, humor pontual.
4. **Virada:** a informação que muda a percepção ("Mas o que ninguém percebeu…", "É aí que tudo muda"), com uma
   analogia do dia a dia se ajudar.
5. **Recompensa** e pergunta específica para comentários, terminando em "Comenta aí".

Variante testada em canais grandes (opcional; ver `aprendizados-de-referencias.md`): ação estranha → zombaria →
zombaria maior → "Sabe por quê?" com analogia → reviravolta com piada de retorno.

## Pontes entre parágrafos (o erro que mais voltou)
Nenhuma passagem pode ser abrupta. Isso vale em três pontos:
- **Gancho → 2º parágrafo:** o 2º parágrafo retoma o gancho antes de trazer o dado novo.
- **Entrada de explicação:** anunciada ("Pra entender por que isso é absurdo, primeiro…").
- **Entrada de personagem ou informação nova:** apresentada pela relação com o que já foi dito, nunca "jogada
  seca".

| Seco (evitar) | Com ponte |
|---|---|
| "…aconteceu com o golpe mais famoso do anime." → "A criança era o Goku." | "…aconteceu com o golpe mais famoso do anime." → "E a criança dessa história é ninguém menos que o Goku." |
| "…como esse golpe funciona." → "O mestre junta o ki nas mãos." | "…como esse golpe funciona." → "Tudo começa nas mãos: o mestre junta o ki…" |
| "Ele mudou o nome." → "Kamehameha era um rei." | "Ele mudou o nome." → "E o nome escolhido tem história: Kamehameha foi um rei de verdade." |

O `tools/script_check.py` lista cada junção (fim de um parágrafo → começo do próximo) e marca as que não começam com
ponte. Leia todas, inclusive as não marcadas.

## Escrita
- **Tamanho:** de 195 a 220 palavras para 70 a 80 s. A voz Puck fala cerca de 170 palavras/min; acima de 220
  palavras, cortar antes de mandar.
- **Frases:** de 8 a 15 palavras, números por extenso (o TTS lê melhor), nada de descrever o que a imagem já mostra.
- **Pronúncia:** nome estrangeiro escrito como se fala ("Sáske", "Kamerrameha", "Toriiáma"); a legenda usa a grafia
  certa.
- **Natureza da informação:** diferenciar canônico, adaptação, teoria e opinião.

## Texto para o TTS (formato obrigatório)
Parágrafos curtos, **um por momento da história**, separados por linha em branco, terminando em "Comenta aí".
Nunca um bloco único. Exemplo real:

```
Pausa o seu anime agora. Quem desenhou esse quadro ganhou o preço de uma coxinha. Talvez menos.

E isso tem explicação. Cada episódio tem milhares de desenhos, e boa parte deles sai da mão de alguém que você nunca vai conhecer: o animador de intervalo, quem desenha o movimento entre uma pose e outra.

E ele não ganha por hora. Ganha por desenho. Cada folha vale... uns seis reais.

...

Você sabia disso? Comenta aí.
```

Conferência antes de mandar: `python3 tools/script_check.py roteiro.txt --plano work/FRASES.md`. Mostra palavras,
duração estimada, algarismos, frases longas, final e junções, e gera a tabela frase × ação da Trava 2. Também marca
os **riscos por frase** pelas famílias do padrão: mãos e poses (C), física e impacto (B, F), efeito (F), número ou
explicação (A, F), cenário ou objeto (B), nome próprio (D) e verbo de ação (E). A frase com mais riscos é a
candidata à cena piloto (Trava 2,5).

## Voz (Google AI Studio, padrão do canal)
- Voz **Puck**.
- Instrução de estilo: `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final`
  (troque "fãs de anime" pelo público do canal).
- Texto limpo: a narração expressiva (com colchetes e marcações) foi testada em 13/12/2026 e descartada.
- Exportar sem música. Se alguma palavra mudar na gravação, mandar o texto final junto: é ele que sincroniza tudo.
- Alternativa fora do padrão: ElevenLabs (voz de narrador, velocidade 1,05–1,1, estabilidade 45–55%).
