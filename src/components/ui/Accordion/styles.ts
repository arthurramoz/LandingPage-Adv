import styled from 'styled-components';

export const List = styled.ul`
  width: 100%;
  min-width: 0;
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
`;

export const Item = styled.li<{ $open: boolean }>`
  width: 100%;
  border-bottom: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
`;

export const QuestionHeading = styled.h3`
  width: 100%;
  max-width: none;
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  letter-spacing: normal;
  text-wrap: normal;
`;

export const Question = styled.button`
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  width: 100%;
  min-height: 68px;
  padding-block: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.input};
  text-align: left;

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const QuestionIndex = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.accent};
`;

export const QuestionText = styled.span`
  min-width: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.primary};
  overflow-wrap: break-word;
`;

export const IconMark = styled.span<{ $open: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme, $open }) =>
    $open ? theme.colors.primary : theme.colors.paper2};
  color: ${({ theme, $open }) =>
    $open ? theme.colors.plate : theme.colors.primary};
`;

export const Answer = styled.div`
  padding-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const AnswerBody = styled.p`
  margin-left: calc(2rem + ${({ theme }) => theme.spacing.md});
  max-width: 58ch;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textMuted};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-left: 0;
  }
`;
