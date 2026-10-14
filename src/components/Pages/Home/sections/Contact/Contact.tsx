'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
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
  ContactForm,
  FormRow,
  FormGroup,
  FormLabel,
  FormInput,
  FormSelect,
  FormTextarea,
  FormErrorMessage,
  FormSubmitButton,
  FormSuccessBanner,
} from './styles';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  area: string;
  message: string;
}

const contactSchema = yup.object().shape({
  name: yup.string().required('Por favor, informe seu nome completo.'),
  phone: yup
    .string()
    .required('Informe um número de telefone ou WhatsApp para contato.'),
  email: yup
    .string()
    .email('Informe um e-mail válido.')
    .required('O e-mail é obrigatório para retorno formal.'),
  area: yup.string().required('Selecione uma área jurídica.'),
  message: yup.string().required('Descreva brevemente o seu caso ou dúvida.'),
});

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
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    setLoading(true);

    const text = encodeURIComponent(
      `Olá Dra. Solange!\n\nMe chamo *${data.name}* e gostaria de agendar uma consulta.\n\n*Área de Interesse:* ${data.area}\n*E-mail:* ${data.email}\n*Telefone:* ${data.phone}\n\n*Resumo do caso:* ${data.message}`,
    );

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
      reset();
    }, 600);
  };

  return (
    <ContactSection id="contato">
      <ContactContent>
        <ContactTextArea>
          <ContactTag>Contato & Agendamento</ContactTag>
          <ContactTitle>Precisa de Assessoria Jurídica?</ContactTitle>
          <ContactDescription>
            Entre em contato conosco para agendar uma consulta. Estamos prontos
            para ouvir sua história e defender seus direitos com a dedicação e o
            sigilo que você merece.
          </ContactDescription>

          <ContactInfoList>
            {CONTACT_INFO.map(info => (
              <ContactInfoItem key={info.label}>
                <ContactInfoIcon>
                  <Icon icon={info.icon} aria-hidden="true" />
                </ContactInfoIcon>
                <ContactInfoText>
                  <ContactInfoLabel>{info.label}</ContactInfoLabel>
                  <ContactInfoValue>{info.value}</ContactInfoValue>
                </ContactInfoText>
              </ContactInfoItem>
            ))}
          </ContactInfoList>

          <div style={{ marginTop: '2rem' }}>
            <WhatsAppButton
              href="https://wa.me/5511999999999?text=Ol%C3%A1%20Dra.%20Solange!%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar agora diretamente com a Dra. Solange pelo WhatsApp"
            >
              <Icon icon="mdi:whatsapp" aria-hidden="true" />
              Atendimento Imediato via WhatsApp
            </WhatsAppButton>
          </div>
        </ContactTextArea>

        <ContactCtaArea>
          <ContactCtaTitle>Agende sua Consulta</ContactCtaTitle>
          <ContactCtaText>
            Preencha os dados abaixo para receber uma análise preliminar e
            retorno prioritário de nossa equipe:
          </ContactCtaText>

          {submitted && (
            <FormSuccessBanner aria-live="polite">
              <strong>Mensagem enviada com sucesso!</strong>
              Nossa equipe já recebeu suas informações e entrará em contato em breve.
            </FormSuccessBanner>
          )}

          <ContactForm onSubmit={handleSubmit(onSubmit)} noValidate>
            <FormGroup>
              <FormLabel htmlFor="contact-name">Nome completo *</FormLabel>
              <FormInput
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Ex: Maria Silva…"
                {...register('name')}
              />
              {errors.name && (
                <FormErrorMessage role="alert">
                  <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
                  {errors.name.message}
                </FormErrorMessage>
              )}
            </FormGroup>

            <FormRow>
              <FormGroup>
                <FormLabel htmlFor="contact-phone">WhatsApp / Telefone *</FormLabel>
                <FormInput
                  id="contact-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Ex: (11) 98765-4321…"
                  {...register('phone')}
                />
                {errors.phone && (
                  <FormErrorMessage role="alert">
                    <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
                    {errors.phone.message}
                  </FormErrorMessage>
                )}
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="contact-email">E-mail *</FormLabel>
                <FormInput
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="Ex: seu@email.com…"
                  {...register('email')}
                />
                {errors.email && (
                  <FormErrorMessage role="alert">
                    <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
                    {errors.email.message}
                  </FormErrorMessage>
                )}
              </FormGroup>
            </FormRow>

            <FormGroup>
              <FormLabel htmlFor="contact-area">Área de Atuação *</FormLabel>
              <FormSelect id="contact-area" {...register('area')}>
                <option value="">Selecione uma área de interesse…</option>
                <option value="Direito de Família">Direito de Família (Divórcio, Pensão, Guarda)</option>
                <option value="Direito Trabalhista">Direito Trabalhista (Rescisão, Horas Extras, Danos)</option>
                <option value="Direito Cível">Direito Cível (Contratos, Indenizações, Cobranças)</option>
                <option value="Direito do Consumidor">Direito do Consumidor (Práticas Abusivas, Danos)</option>
                <option value="Direito Imobiliário">Direito Imobiliário (Usucapião, Locação, Imóveis)</option>
                <option value="Direito Previdenciário">Direito Previdenciário (INSS, Aposentadorias)</option>
                <option value="Outro">Outra questão jurídica</option>
              </FormSelect>
              {errors.area && (
                <FormErrorMessage role="alert">
                  <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
                  {errors.area.message}
                </FormErrorMessage>
              )}
            </FormGroup>

            <FormGroup>
              <FormLabel htmlFor="contact-message">Resumo do Caso *</FormLabel>
              <FormTextarea
                id="contact-message"
                rows={3}
                placeholder="Descreva resumidamente a situação para que possamos avaliar…"
                {...register('message')}
              />
              {errors.message && (
                <FormErrorMessage role="alert">
                  <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
                  {errors.message.message}
                </FormErrorMessage>
              )}
            </FormGroup>

            <FormSubmitButton type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Icon icon="mdi:loading" className="animate-spin" aria-hidden="true" />
                  Enviando solicitação…
                </>
              ) : (
                <>
                  <Icon icon="mdi:send-outline" aria-hidden="true" />
                  Enviar Solicitação de Consulta
                </>
              )}
            </FormSubmitButton>
          </ContactForm>

          <ContactMapNote>
            Atendimento presencial em São Paulo/SP ou 100% online em todo o Brasil
          </ContactMapNote>
        </ContactCtaArea>
      </ContactContent>
    </ContactSection>
  );
};

export default Contact;
