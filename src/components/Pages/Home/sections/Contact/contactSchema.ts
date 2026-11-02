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
  name: yup.string().required('Por favor, informe seu nome completo.'),
  phone: yup
    .string()
    .required('Informe um número de telefone ou WhatsApp para contato.'),
  email: yup
    .string()
    .email('Informe um email válido.')
    .required('O email é obrigatório para retorno formal.'),
  area: yup.string().required('Selecione uma área jurídica.'),
  message: yup.string().required('Descreva brevemente o seu caso ou dúvida.'),
});

export const buildContactMessage = (data: ContactFormData) =>
  `Olá Dra. Solange!\n\nMe chamo *${data.name}* e gostaria de agendar uma consulta.\n\n*Área de interesse:* ${data.area}\n*Email:* ${data.email}\n*Telefone:* ${data.phone}\n\n*Resumo do caso:* ${data.message}`;
