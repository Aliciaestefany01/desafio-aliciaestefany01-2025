class AbrigoAnimais {
  constructor() {
    this.ANIMAIS = {
      'REX':   { nome: 'Rex', especie: 'cão',  brinquedos: ['RATO','BOLA'] },
      'MIMI':  { nome: 'Mimi', especie: 'gato', brinquedos: ['BOLA','LASER'] },
      'FOFO':  { nome: 'Fofo', especie: 'gato', brinquedos: ['BOLA','RATO','LASER'] },
      'ZERO':  { nome: 'Zero', especie: 'gato', brinquedos: ['RATO','BOLA'] },
      'BOLA':  { nome: 'Bola', especie: 'cão',  brinquedos: ['CAIXA','NOVELO'] },
      'BEBE':  { nome: 'Bebe', especie: 'cão',  brinquedos: ['LASER','RATO','BOLA'] },
      'LOCO':  { nome: 'Loco', especie: 'jabuti', brinquedos: ['SKATE','RATO'] }
    };

    this.BRINQUEDOS = Object.values(this.ANIMAIS).flatMap(a => a.brinquedos);
  }

  encontraPessoas(pessoa1Str, pessoa2Str, ordemStr) {
    let pessoa1 = this.parseLista(pessoa1Str);
    let pessoa2 = this.parseLista(pessoa2Str);
    let ordem = this.parseLista(ordemStr);

    if (this.possuiDuplicacoes(pessoa1) || this.possuiDuplicacoes(pessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    for (const b of [...pessoa1, ...pessoa2]) {
      if (!this.BRINQUEDOS.includes(b)) {
        return { erro: 'Brinquedo inválido' };
      }
    }

    if (this.possuiDuplicacoes(ordem)) {
      return { erro: 'Animal inválido' };
    } 

    for (const a of ordem) {
      if (!this.ANIMAIS[a]) {
        return { erro: 'Animal inválido' };
      } 
    }

    let atribuicaoAnimais = {};
    let contAnimaisPessoa1 = 0, contAnimaisPessoa2 = 0;

    for (const nomeAnimalUpper of ordem) {
      const animal = this.ANIMAIS[nomeAnimalUpper];
      const brinquedosFav = animal.brinquedos.map(x => x.toUpperCase());

      const pessoa1Confere = this.verificarSequencia(brinquedosFav, pessoa1);
      const pessoa2Confere = this.verificarSequencia(brinquedosFav, pessoa2);

      let padrao = 'abrigo';

      const pessoa1PodeAdotar = pessoa1Confere && (contAnimaisPessoa1 < 3);
      const pessoa2PodeAdotar = pessoa2Confere && (contAnimaisPessoa2 < 3);

      if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
        padrao = 'abrigo'; 
      } else if (pessoa1PodeAdotar) {
        padrao = 'pessoa 1'; 
        contAnimaisPessoa1++;
      } else if (pessoa2PodeAdotar) {
        padrao = 'pessoa 2'; 
        contAnimaisPessoa2++;
      }

      atribuicaoAnimais[nomeAnimalUpper] = padrao;
    }

    if (this.ANIMAIS['LOCO'] && ordem.includes('LOCO') && atribuicaoAnimais['LOCO'] === 'abrigo') {
      const brinquedosFavoritosLoco = this.ANIMAIS['LOCO'].brinquedos.map(x => x.toUpperCase());

      const pessoa1PossuiAminais = Object.values(atribuicaoAnimais).some(v => v === 'pessoa 1');
      const pessoa2PossuiAminais = Object.values(atribuicaoAnimais).some(v => v === 'pessoa 2');

      const pessoa1PossuiBrinquedos = this.verificarContemTudo(brinquedosFavoritosLoco, pessoa1) && (contAnimaisPessoa1 < 3);
      const pessoa2PossuiBrinquedos = this.verificarContemTudo(brinquedosFavoritosLoco, pessoa2) && (contAnimaisPessoa2 < 3);

      let cand1 = pessoa1PossuiAminais && pessoa1PossuiBrinquedos;
      let cand2 = pessoa2PossuiAminais && pessoa2PossuiBrinquedos;

      if (cand1 && !cand2) {
        atribuicaoAnimais['LOCO'] = 'pessoa 1'; 
        contAnimaisPessoa1++;
      } else if (cand2 && !cand1) {
        atribuicaoAnimais['LOCO'] = 'pessoa 2'; 
        contAnimaisPessoa2++;
      }
    }

    const listaFinalEmOrdem = Object.keys(atribuicaoAnimais)
      .map(k => ({ nome: this.ANIMAIS[k].nome, dono: atribuicaoAnimais[k] }))
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
      .map(x => `${x.nome} - ${x.dono}`);

    return { lista: listaFinalEmOrdem };
  }

  parseLista(s) {
    return s.split(',').map(x => x.trim().toUpperCase()).filter(Boolean);
  }

  possuiDuplicacoes(arr) {
    return new Set(arr).size !== arr.length;
  }

  verificarSequencia(brinquedos, seq) {
    let i = 0;
    for (const x of seq) {
      if (x === brinquedos[i]) i++;

      if (i === brinquedos.length) {
        return true;
      } 
    }
    return brinquedos.length === 0;
  }

  verificarContemTudo(brinquedos, seq) {
    return brinquedos.every(p => seq.includes(p));
  }
}

export { AbrigoAnimais as AbrigoAnimais };
