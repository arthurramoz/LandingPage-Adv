import styled from 'styled-components';
import { fadeInUp } from '@/components/Shared/styles';

export const AboutSection = styled.section`
  padding: ${({ theme }) => theme.spacing['5xl']} 0;
  background: ${({ theme }) => theme.colors.white};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['3xl']} 0;
  }
`;

export const AboutContent = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing['4xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing['2xl']};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 ${({ theme }) => theme.spacing.md};
  }
`;

export const AboutImageArea = styled.div`
  flex: 0 0 400px;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    flex: 0 0 auto;
    width: 100%;
    max-width: 400px;
  }
`;

export const AboutImageWrapper = styled.div`
  position: relative;
  border-radius: ${({ theme }) => theme.radius.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};

  &::before {
    content: '';
    position: absolute;
    top: -12px;
    left: -12px;
    right: 12px;
    bottom: 12px;
    border: 2px solid ${({ theme }) => theme.colors.accent};
    border-radius: ${({ theme }) => theme.radius.xl};
    z-index: -1;
  }
`;

export const AboutImage = styled.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  object-position: center top;
  display: block;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 380px;
  }
`;

export const AboutExperienceBadge = styled.div`
  position: absolute;
  bottom: -20px;
  right: -20px;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent},
    ${({ theme }) => theme.colors.accentDark}
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ theme }) => theme.shadows.gold};
  z-index: 2;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100px;
    height: 100px;
    bottom: -10px;
    right: -10px;
  }
`;

export const BadgeNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  line-height: 1;
  font-variant-numeric: tabular-nums;
`;

export const BadgeText = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  line-height: 1.2;
`;

export const AboutTextArea = styled.div`
  flex: 1;
  animation: ${fadeInUp} 0.8s ease forwards;
`;

export const AboutTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const AboutTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

export const AboutDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const AboutStats = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing['2xl']};
  margin-top: ${({ theme }) => theme.spacing['2xl']};
  padding-top: ${({ theme }) => theme.spacing['2xl']};
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

export const AboutStatItem = styled.div`
  display: flex;
  flex-direction: column;
`;

export const AboutStatNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.accent};
  line-height: 1;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  font-variant-numeric: tabular-nums;
`;

export const AboutStatLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;
