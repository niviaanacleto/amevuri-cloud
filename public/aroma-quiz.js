(() => {
  'use strict';
  const profiles = {
    refugio: { fragrance: 'pausa', title: 'Refúgio', copy: 'Você procura serenidade e delicadeza. O chá verde e a flor de laranjeira acompanham esse momento de descanso.' },
    leveza: { fragrance: 'luz', title: 'Leveza', copy: 'O limão siciliano e a hortelã trazem frescor aos ambientes claros.' },
    presenca: { fragrance: 'cumaru', title: 'Presença', copy: 'Você gosta de uma assinatura marcante. Cumaru e sândalo trazem uma presença amadeirada, quente e envolvente.' },
    aconchego: { fragrance: 'sakura', title: 'Aconchego', copy: 'A doçura da maçã e o toque macio do musk acompanham a flor de cerejeira.' }
  };
  const fragrances = {
    pausa:{product:'Green Tea', notes:'Chá verde · flor de laranjeira · íris',link:'/green-tea'},
    luz:{product:'Limão Siciliano & Hortelã',notes:'Limão siciliano · hortelã · cedro',link:'/limao-siciliano-hortela'},
    sakura: { product: 'Árvore de Sakura & Musk', notes: 'Flor de cerejeira · frutas suaves · musk', link: '/sakura-musk' },
    cumaru: { product: 'Cumaru & Sândalo', notes: 'Cumaru · sândalo · madeiras cremosas', link: '/cumaru-sandalo' }
  };
  function resolve(answers) {
    const valid = answers.filter(answer => Object.hasOwn(profiles, answer));
    if (valid.length !== 4) throw new Error('Responda às quatro perguntas.');
    const scores = { sakura: 0, cumaru: 0, pausa: 0, luz: 0 };
    valid.forEach(answer => scores[profiles[answer].fragrance]++);
    const highest = Math.max(...Object.values(scores));
    // Em empate, vale a primeira preferência expressa entre os aromas empatados.
    const winner = valid.map(answer => profiles[answer].fragrance).find(id => scores[id] === highest);
    const profile = profiles[valid.find(answer => profiles[answer].fragrance === winner)];
    return { ...profile, ...fragrances[winner] };
  }
  window.AMEVURI_QUIZ = Object.freeze({ resolve });
})();
