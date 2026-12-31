import styled, { keyframes } from 'styled-components';

const revealAnswer = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const List = styled.ul`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Item = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const QuestionHeading = styled.h3`
  margin: 0;
  font-size: inherit;
`;

export const Question = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.lg} 0;
  border-radius: ${({ theme }) => theme.radius.sm};
  text-align: left;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  color: ${({ theme }) => theme.colors.primary};

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

export const Answer = styled.div`
  animation: ${revealAnswer} ${({ theme }) => theme.transitions.base};

  p {
    padding-bottom: ${({ theme }) => theme.spacing.lg};
    max-width: 40rem;
    font-size: ${({ theme }) => theme.fontSizes.base};
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;
