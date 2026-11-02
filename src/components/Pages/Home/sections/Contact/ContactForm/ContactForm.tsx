'use client';

import { useState } from 'react';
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
import { Form, FormNote, FormRow, Success } from './styles';

const AREA_OPTIONS = [...PRACTICE_AREAS.map(area => area.title), OTHER_AREA];

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: yupResolver(contactSchema) });

  const onSubmit = (data: ContactFormData) => {
    window.open(
      buildWhatsAppLink(buildContactMessage(data)),
      '_blank',
      'noopener,noreferrer',
    );
    setSubmitted(true);
    reset();
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Solicitar consulta</h3>

      <FormRow>
        <Field
          id="contact-name"
          label="Nome completo"
          error={errors.name?.message}
        >
          <Input
            id="contact-name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register('name')}
          />
        </Field>
        <Field
          id="contact-phone"
          label="Telefone / WhatsApp"
          error={errors.phone?.message}
        >
          <Input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register('phone')}
          />
        </Field>
      </FormRow>

      <FormRow>
        <Field id="contact-email" label="Email" error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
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
            aria-invalid={!!errors.area}
            {...register('area')}
          >
            <option value="">Selecione</option>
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
          placeholder="Descreva brevemente a situação."
          aria-invalid={!!errors.message}
          {...register('message')}
        />
      </Field>

      <Button type="submit" fullWidth>
        Enviar solicitação
      </Button>

      {submitted && (
        <Success role="status">
          Solicitação preparada! Finalize o envio na janela do WhatsApp.
        </Success>
      )}

      <FormNote>
        Seus dados são tratados com sigilo e usados apenas para retorno do
        atendimento.
      </FormNote>
    </Form>
  );
};

export default ContactForm;
