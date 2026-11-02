import styled from 'styled-components';

export const List = styled.ul`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Item = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Question = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.lg} 0;
  text-align: left;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  color: ${({ theme }) => theme.colors.primary};

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

export const Answer = styled.div<{ $open: boolean }>`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? '1fr' : '0fr')};
  transition: grid-template-rows ${({ theme }) => theme.transitions.slow};
`;

export const AnswerInner = styled.div`
  overflow: hidden;

  p {
    padding-bottom: ${({ theme }) => theme.spacing.lg};
    max-width: 40rem;
    font-size: ${({ theme }) => theme.fontSizes.base};
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;
