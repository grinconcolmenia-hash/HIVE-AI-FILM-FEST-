import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { GlitchDivider } from '@/components/hive/GlitchDivider';

describe('GlitchDivider', () => {
  it('renders an hr-like element with role separator', () => {
    const { container } = render(<GlitchDivider />);
    expect(container.querySelector('[role="separator"]')).not.toBeNull();
  });
});
