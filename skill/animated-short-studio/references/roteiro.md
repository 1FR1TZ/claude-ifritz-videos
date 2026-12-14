# Ideias, gancho, roteiro e texto para o TTS

## Ideias (sempre 10, numeradas)
Cada ideia traz:
- **Título** de 5 a 8 palavras, curioso e direto.
- **Gancho falado**: a primeira frase, uma afirmação absurda dita como fato ("Quem desenhou esse quadro ganhou o preço de uma coxinha").
- **Reviravolta / recompensa** em uma linha.
- **2–3 momentos visuais** fortes (queda, revelação, perseguição, comparação).
- **Classificação**: fato documentado, teoria, opinião, relato controverso ou lenda.

O que faz uma boa ideia para o formato:
- Uma história com causa e efeito física que dá para mostrar.
- Um personagem comum, conflito que cresce e virada no final.
- Cenário montável com formas simples + kits 3D + personagens em cartão.
- Variedade entre as 10: personagens, bastidores, mistérios, diferenças entre versões, números, rankings, acontecimentos recentes.
- **Mais "punch"**: ganchos apelativos que prendem no primeiro segundo; comparações próximas do público (valores em
  reais, coisas do dia a dia, "o preço de uma coxinha") em vez de números abstratos ou em dólar.
- Fatos apresentados como verdadeiros são **pesquisados antes**. Boato viral não vira fato: "dizem que…", "a lenda conta…".

## Estrutura do roteiro (padrão do canal)
1. **Gancho (0–2 s)**: pergunta, afirmação forte, paradoxo ou promessa. Sem saudação.
2. **Contexto** em 1–2 frases: quem, onde, quando, o detalhe que importa. Não entrega a resposta.
3. **Escalada**: 2–4 momentos, cada um mais interessante; consequências, obstáculos, comparações, humor pontual.
4. **Virada**: "Mas o que ninguém percebeu…", "É aí que tudo muda" — a informação que muda a percepção; analogia do dia a dia se ajudar.
5. **Recompensa** e pergunta específica para comentários, terminando em "Comenta aí".

Variante testada em canais grandes (opcional, ver `aprendizados-de-referencias.md`): ação estranha → zombaria →
zombaria maior → "You see…" com analogia → reviravolta com piada de retorno.

## Escrita
- ~150–165 palavras por minuto (70 s ≈ 180–190 palavras; 80 s ≈ 210). A duração real vem da voz.
- Frases de 8 a 15 palavras, números por extenso (o TTS lê melhor), nada de descrever o que a imagem já mostra.
- Diferenciar canônico, adaptação, teoria e opinião.

## Texto para o TTS (formato obrigatório)
Parágrafos curtos, **um por momento da história**, separados por linha em branco, terminando em "Comenta aí".
Nunca um bloco único. Exemplo real:

```
Pausa o seu anime agora. Quem desenhou esse quadro ganhou o preço de uma coxinha. Talvez menos.

Cada episódio tem milhares de desenhos. E boa parte deles sai da mão de alguém que você nunca vai conhecer. O animador de intervalo. Quem desenha o movimento entre uma pose e outra.

Ele não ganha por hora. Ganha por desenho. E cada folha vale... uns seis reais.

...

Você sabia disso? Comenta aí.
```

Depois de gravar, `tools/beats.py` também gera `work/voice_text.txt` com uma frase por parágrafo: serve para
regravar trechos alinhando as pausas da voz com os cortes.

## Voz (Google AI Studio, padrão do canal)
- Voz **Puck**.
- Instrução de estilo: `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo acelerado mas claro,
  pausas curtas no fim das frases, suspense na parte final` (troque "fãs de anime" pelo público do canal).
- Exportar sem música. Se mudar alguma palavra ao gravar, mandar o texto final junto: é ele que sincroniza tudo.
- **Narração expressiva (colchetes/tags):** testada em 13/12/2026 no Google AI Studio e descartada pelo usuário (ficou ruim). Padrão continua: roteiro limpo + instrução de estilo base, voz Puck.
- Alternativa: ElevenLabs (voz de narrador, velocidade 1,05–1,1, estabilidade 45–55%).
