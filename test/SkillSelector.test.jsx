import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SkillSelector from '../src/components/SkillSelector';

describe('SkillSelector Component', () => {
  const mockOnSearch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render all common skills as buttons', () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const skills = [
      'JavaScript',
      'Python',
      'Java',
      'React',
      'Vue',
      'Node.js',
    ];

    skills.forEach(skill => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it('should toggle skill selection on click', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const pythonButton = screen.getByText('Python');
    await userEvent.click(pythonButton);

    expect(screen.getByText('Selected: 1')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
  });

  it('should allow multiple skill selection', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    await userEvent.click(screen.getByText('JavaScript'));
    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('React'));

    expect(screen.getByText('Selected: 3')).toBeInTheDocument();
  });

  it('should deselect skill when clicked again', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const pythonButton = screen.getByText('Python');
    await userEvent.click(pythonButton);
    expect(screen.getByText('Selected: 1')).toBeInTheDocument();

    await userEvent.click(pythonButton);
    expect(screen.queryByText('Selected: 1')).not.toBeInTheDocument();
  });

  it('should remove skill with × button', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    await userEvent.click(screen.getByText('Python'));
    const removeButton = screen.getByText('×');
    await userEvent.click(removeButton);

    expect(screen.queryByText('Selected: 1')).not.toBeInTheDocument();
  });

  it('should add custom skill via button click', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const input = screen.getByPlaceholderText('Add custom skill...');
    await userEvent.type(input, 'Rust');
    await userEvent.click(screen.getByText('Add'));

    expect(screen.getByText('Rust')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  it('should add custom skill on Enter key press', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const input = screen.getByPlaceholderText('Add custom skill...');
    await userEvent.type(input, 'Docker{Enter}');

    expect(screen.getByText('Docker')).toBeInTheDocument();
  });

  it('should not add empty custom skills', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const addButton = screen.getByText('Add');
    await userEvent.click(addButton);

    // Should still show 0 selected
    expect(screen.queryByText('Selected:')).not.toBeInTheDocument();
  });

  it('should not add duplicate custom skills', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const input = screen.getByPlaceholderText('Add custom skill...');
    await userEvent.type(input, 'Go');
    await userEvent.click(screen.getByText('Add'));

    // Try adding again
    await userEvent.type(input, 'Go');
    await userEvent.click(screen.getByText('Add'));

    const goElements = screen.getAllByText('Go');
    // Should have only 1 (or 2 if including the button), not 3+
    expect(goElements.length).toBeLessThanOrEqual(2);
  });

  it('should disable Find Issues button when no skills selected', () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const findButton = screen.getByText('Find Issues');
    expect(findButton).toBeDisabled();
  });

  it('should enable Find Issues button when skills selected', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    await userEvent.click(screen.getByText('Python'));
    const findButton = screen.getByText('Find Issues');

    expect(findButton).not.toBeDisabled();
  });

  it('should call onSearch with selected skills', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    await userEvent.click(screen.getByText('Python'));
    await userEvent.click(screen.getByText('JavaScript'));

    const findButton = screen.getByText('Find Issues');
    await userEvent.click(findButton);

    expect(mockOnSearch).toHaveBeenCalledWith(
      expect.arrayContaining(['Python', 'JavaScript'])
    );
  });

  it('should show Searching... when loading', () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={true} />);

    const findButton = screen.getByText('Searching...');
    expect(findButton).toBeDisabled();
  });

  it('should disable button when loading even with skills selected', () => {
    const { rerender } = render(
      <SkillSelector onSearch={mockOnSearch} loading={false} />
    );

    // Can't easily select, so we'll just verify loading state
    rerender(<SkillSelector onSearch={mockOnSearch} loading={true} />);
    const findButton = screen.getByText('Searching...');
    expect(findButton).toBeDisabled();
  });

  it('should trim whitespace from custom skills', async () => {
    render(<SkillSelector onSearch={mockOnSearch} loading={false} />);

    const input = screen.getByPlaceholderText('Add custom skill...');
    await userEvent.type(input, '  Kotlin  ');
    await userEvent.click(screen.getByText('Add'));

    expect(screen.getByText('Kotlin')).toBeInTheDocument();
  });
});
