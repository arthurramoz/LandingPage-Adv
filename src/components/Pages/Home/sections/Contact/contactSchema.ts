import * as yup from 'yup';

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  area: string;
  message: string;
}

export const OTHER_AREA = 'Outra questão jurídica';

export const contactSchema = yup.object({
  name: yup.string().trim().required('Informe seu nome completo.'),
  phone: yup
    .string()
    .required('Informe um telefone ou WhatsApp com DDD, ex.: (11) 99999-9999.')
    .test(
      'phone-digits',
      'Informe um telefone válido com DDD (10 ou 11 dígitos), ex.: (11) 99999-9999.',
      value => {
        const digits = (value ?? '').replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 13;
      },
    ),
  email: yup
    .string()
    .trim()
    .email('Informe um email válido, como nome@exemplo.com.')
    .required('Informe seu email para retorno formal.'),
  area: yup.string().required('Selecione uma área jurídica.'),
  message: yup
    .string()
    .trim()
    .required('Descreva brevemente o seu caso ou dúvida.'),
});

export const buildContactMessage = (data: ContactFormData) =>
  `Olá Dra. Solange!\n\nMe chamo *${data.name}* e gostaria de agendar uma consulta.\n\n*Área de interesse:* ${data.area}\n*Email:* ${data.email}\n*Telefone:* ${data.phone}\n\n*Resumo do caso:* ${data.message}`;
