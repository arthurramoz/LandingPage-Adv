import { Icon } from '@iconify/react';
import {
  ContactSection,
  ContactContent,
  ContactTextArea,
  ContactTag,
  ContactTitle,
  ContactDescription,
  ContactInfoList,
  ContactInfoItem,
  ContactInfoIcon,
  ContactInfoText,
  ContactInfoLabel,
  ContactInfoValue,
  ContactCtaArea,
  ContactCtaTitle,
  ContactCtaText,
  WhatsAppButton,
  ContactMapNote,
} from './styles';

const CONTACT_INFO = [
  {
    icon: 'mdi:phone-outline',
    label: 'Telefone',
    value: '(11) 99999-9999',
  },
  {
    icon: 'mdi:email-outline',
    label: 'E-mail',
    value: 'contato@drasolange.com.br',
  },
  {
    icon: 'mdi:map-marker-outline',
    label: 'Endereço',
    value: 'Rua Exemplo, 123 — Centro, São Paulo/SP',
  },
  {
    icon: 'mdi:clock-outline',
    label: 'Horário',
    value: 'Seg. a Sex. — 9h às 18h',
  },
];

const Contact = () => {
  return (
    <ContactSection id="contato">
      <ContactContent>
        <ContactTextArea>
          <ContactTag>Contato</ContactTag>
          <ContactTitle>Precisa de Assessoria Jurídica?</ContactTitle>
          <ContactDescription>
            Entre em contato conosco para agendar uma consulta. Estamos prontos
            para ouvir sua história e defender seus direitos com a dedicação que
            você merece.
          </ContactDescription>

          <ContactInfoList>
            {CONTACT_INFO.map(info => (
              <ContactInfoItem key={info.label}>
                <ContactInfoIcon>
                  <Icon icon={info.icon} />
                </ContactInfoIcon>
                <ContactInfoText>
                  <ContactInfoLabel>{info.label}</ContactInfoLabel>
                  <ContactInfoValue>{info.value}</ContactInfoValue>
                </ContactInfoText>
              </ContactInfoItem>
            ))}
          </ContactInfoList>
        </ContactTextArea>

        <ContactCtaArea>
          <ContactCtaTitle>Fale Conosco pelo WhatsApp</ContactCtaTitle>
          <ContactCtaText>
            Atendimento rápido e prático. Clique no botão abaixo e envie sua
            mensagem diretamente para nosso escritório.
          </ContactCtaText>
          <WhatsAppButton
            href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon icon="mdi:whatsapp" />
            Iniciar Conversa
          </WhatsAppButton>
          <ContactMapNote>
            Primeira consulta com condições especiais
          </ContactMapNote>
        </ContactCtaArea>
      </ContactContent>
    </ContactSection>
  );
};

export default Contact;
