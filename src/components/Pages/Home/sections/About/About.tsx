import Image from 'next/image';
import { getSite } from '@/services/content.service';
import { AboutRoot, Fact, Facts, Portrait, Story } from './styles';

const About = () => {
  const site = getSite();
  const facts = [
    {
      label: 'Atendimento',
      value: 'Presencial em São Paulo ou por vídeo, para todo o Brasil',
    },
    { label: 'Horário', value: site.hours },
    { label: 'Registro', value: site.oab },
  ];

  return (
    <AboutRoot id="sobre" data-tone="ink">
      <Portrait>
        <Image
          src="/img/celina-linhares.jpg"
          alt="Dra. Celina Linhares, de blazer escuro e camisa branca, olhando para a câmera"
          fill
          quality={90}
          sizes="(max-width: 60rem) 100vw, 50vw"
        />
      </Portrait>
      <Story>
        <h2>Quem cuida do seu caso</h2>
        <p>
          A {site.lawyer} atende pessoas e famílias em assuntos que mexem com a
          casa, o trabalho e a renda.
        </p>
        <p>
          Ela conduz a primeira conversa, explica o que a lei diz em linguagem
          clara e mantém você informado durante todo o processo. O que você
          contar fica protegido pelo sigilo profissional.
        </p>
        <Facts>
          {facts.map(({ label, value }) => (
            <Fact key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Fact>
          ))}
        </Facts>
      </Story>
    </AboutRoot>
  );
};

export default About;
