'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Button from '@/components/ui/Button/Button';
import Field from '@/components/ui/Field/Field';
import { Input, Select, Textarea } from '@/components/ui/Field/styles';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import {
  buildContactMessage,
  ContactFormData,
  contactSchema,
  OTHER_AREA,
} from '../contactSchema';
import {
  FallbackLink,
  Form,
  FormHeader,
  FormNote,
  FormRow,
  PopupNotice,
  StatusMessage,
} from './styles';

const AREA_OPTIONS = [...PRACTICE_AREAS.map(area => area.title), OTHER_AREA];

type SubmitFeedback =
  | { status: 'idle' }
  | { status: 'opened' }
  | { status: 'popup-blocked'; whatsappUrl: string };

const ContactForm = () => {
  const [feedback, setFeedback] = useState<SubmitFeedback>({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ContactFormData>({ resolver: yupResolver(contactSchema) });

  useEffect(() => {
    const applyAreaFromParam = (areaValue: string | null) => {
      if (areaValue && AREA_OPTIONS.includes(areaValue)) {
        setValue('area', areaValue, { shouldValidate: false });
      }
    };

    const params = new URLSearchParams(window.location.search);
    applyAreaFromParam(params.get('area'));

    const handleAreaSelect = (e: Event) => {
      const payload = (
        e as CustomEvent<string | { title: string; slug?: string }>
      ).detail;
      const areaTitle =
        typeof payload === 'string' ? payload : (payload?.title ?? null);
      applyAreaFromParam(areaTitle);
    };

    window.addEventListener('select-practice-area', handleAreaSelect);
    return () =>
      window.removeEventListener('select-practice-area', handleAreaSelect);
  }, [setValue]);

  useEffect(() => {
    if (!isDirty) return undefined;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const onSubmit = (data: ContactFormData) => {
    const whatsappUrl = buildWhatsAppLink(buildContactMessage(data));
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (!opened) {
      setFeedback({ status: 'popup-blocked', whatsappUrl });
      return;
    }

    setFeedback({ status: 'opened' });
    reset();
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormHeader>
        <h3>Solicitar consulta</h3>
        <p>Preencha os dados abaixo para abrir a triagem no WhatsApp.</p>
      </FormHeader>

      <FormRow>
        <Field
          id="contact-name"
          label="Nome completo"
          error={errors.name?.message}
        >
          <Input
            id="contact-name"
            autoComplete="name"
            placeholder="Maria Silva…"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            {...register('name')}
          />
        </Field>
        <Field
          id="contact-phone"
          label="Telefone ou WhatsApp"
          error={errors.phone?.message}
        >
          <Input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(11) 99999-9999…"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            {...register('phone')}
          />
        </Field>
      </FormRow>

      <FormRow>
        <Field id="contact-email" label="Email" error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="nome@exemplo.com…"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            {...register('email')}
          />
        </Field>
        <Field
          id="contact-area"
          label="Área de interesse"
          error={errors.area?.message}
        >
          <Select
            id="contact-area"
            autoComplete="off"
            aria-required="true"
            aria-invalid={!!errors.area}
            aria-describedby={errors.area ? 'contact-area-error' : undefined}
            {...register('area')}
          >
            <option value="">Selecione…</option>
            {AREA_OPTIONS.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
      </FormRow>

      <Field
        id="contact-message"
        label="Resumo do caso"
        error={errors.message?.message}
      >
        <Textarea
          id="contact-message"
          rows={3}
          autoComplete="off"
          placeholder="Descreva brevemente a situação…"
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={
            errors.message ? 'contact-message-error' : undefined
          }
          {...register('message')}
        />
      </Field>

      <Button type="submit" variant="solid" chevron fullWidth>
        Enviar pelo WhatsApp
      </Button>

      {feedback.status === 'opened' && (
        <StatusMessage role="status" aria-live="polite">
          Mensagem montada no WhatsApp. Conclua o envio na aba aberta.
        </StatusMessage>
      )}

      {feedback.status === 'popup-blocked' && (
        <PopupNotice role="status" aria-live="polite">
          O navegador bloqueou a abertura automática do WhatsApp.{' '}
          <FallbackLink
            href={feedback.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir WhatsApp diretamente
          </FallbackLink>
        </PopupNotice>
      )}

      <FormNote>
        Seus dados são tratados com sigilo e usados apenas para retorno do
        atendimento.
      </FormNote>
    </Form>
  );
};

export default ContactForm;
