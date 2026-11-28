import React from 'react';

export const ForensicTools: React.FC = () => (
  <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-4">
    <h3 className="font-serif text-2xl font-bold text-stone-900">Ferramentas médico-periciais</h3>
    <p className="text-sm text-stone-600">
      O simulador legado foi descontinuado nesta interface. Pesos anatômicos fixos sem
      referencial documentado não permitem estimar incapacidade laboral ou dano pessoal.
    </p>
    <p className="text-sm text-stone-600">
      Consulte o MedPer para conhecer a plataforma especializada de organização do raciocínio
      pericial. O protótipo público não deve receber dados reais ou identificáveis.
    </p>
    <a className="inline-block font-semibold underline text-stone-800" href="https://joyceradis.github.io/MedPer/">
      Conhecer o MedPer
    </a>
  </section>
);
