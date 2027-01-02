import styled from 'styled-components';

export const FooterRoot = styled.footer`
  padding-block: ${({ theme }) => theme.layout.sectionGapS}
    calc(${({ theme }) => theme.spacing.xl} + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.onInk};
`;

export const Line = styled.div`
  height: 5px;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.threadOnInk};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 3px;
  }
`;

export const Name = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(3rem, 13.2vw, 12.25rem);
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: -0.04em;
  line-height: 0.95;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  padding-block: ${({ theme }) => theme.spacing['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    padding-block: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Column = styled.div`
  display: grid;
  align-content: start;
  justify-items: start;
  gap: ${({ theme }) => theme.spacing.xs};
  min-width: 0;
`;

export const FooterLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  border-radius: ${({ theme }) => theme.radius.input};
  overflow-wrap: anywhere;

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const Legal = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.onInkMuted};
`;
