import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.container};
  margin-inline: auto;
  padding-left: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-right)
  );
`;

export const Section = styled.section<{ $tone?: 'paper' | 'paper2' }>`
  padding-block: ${({ theme }) => theme.layout.sectionGap};
  background: ${({ theme, $tone = 'paper' }) => theme.colors[$tone]};
`;

export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Intro = styled.div`
  display: grid;
  justify-items: start;
  gap: ${({ theme }) => theme.spacing.lg};
  min-width: 0;
`;

export const Lead = styled.p`
  max-width: 36ch;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.textMuted};
`;
