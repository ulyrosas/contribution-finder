import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Filters from '../src/components/Filters';

describe('Filters Component', () => {
  let mockFilters;
  let mockOnFilterChange;

  beforeEach(() => {
    mockFilters = {
      difficulty: null,
      minDays: 0,
      maxDays: 365,
    };
    mockOnFilterChange = vi.fn();
  });

  it('should render all difficulty level buttons', () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Beginner')).toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeInTheDocument();
    expect(screen.getByText('Medium')).toBeInTheDocument();
    expect(screen.getByText('Hard')).toBeInTheDocument();
    expect(screen.getByText('Expert')).toBeInTheDocument();
  });

  it('should toggle difficulty filter on click', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const easyButton = screen.getByText('Easy');
    await userEvent.click(easyButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      difficulty: 'Easy',
    });
  });

  it('should remove difficulty filter when clicking selected button', async () => {
    const selectedFilters = { ...mockFilters, difficulty: 'Medium' };
    render(<Filters filters={selectedFilters} onFilterChange={mockOnFilterChange} />);

    const mediumButton = screen.getByText('Medium');
    await userEvent.click(mediumButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      difficulty: null,
    });
  });

  it('should highlight selected difficulty button', () => {
    const selectedFilters = { ...mockFilters, difficulty: 'Hard' };
    render(<Filters filters={selectedFilters} onFilterChange={mockOnFilterChange} />);

    const hardButton = screen.getByText('Hard');
    expect(hardButton).toHaveClass('bg-purple-600');
  });

  it('should render activity time range dropdown', () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
  });

  it('should change filter on dropdown selection', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-30');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      minDays: 0,
      maxDays: 30,
    });
  });

  it('should support "Any time" option', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-365');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      minDays: 0,
      maxDays: 365,
    });
  });

  it('should support "Updated in last month" option', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-30');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      minDays: 0,
      maxDays: 30,
    });
  });

  it('should support "Updated in last week" option', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-7');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      minDays: 0,
      maxDays: 7,
    });
  });

  it('should support "Updated today" option', async () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-1');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      ...mockFilters,
      minDays: 0,
      maxDays: 1,
    });
  });

  it('should render Filters heading', () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Filters')).toBeInTheDocument();
  });

  it('should render difficulty label', () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Max Difficulty')).toBeInTheDocument();
  });

  it('should render activity label', () => {
    render(<Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />);

    expect(screen.getByText('Activity (days)')).toBeInTheDocument();
  });

  it('should maintain other filter properties when changing difficulty', async () => {
    const currentFilters = {
      difficulty: null,
      minDays: 0,
      maxDays: 30,
    };
    render(<Filters filters={currentFilters} onFilterChange={mockOnFilterChange} />);

    const beginnerButton = screen.getByText('Beginner');
    await userEvent.click(beginnerButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      difficulty: 'Beginner',
      minDays: 0,
      maxDays: 30,
    });
  });

  it('should maintain other filter properties when changing activity', async () => {
    const currentFilters = {
      difficulty: 'Hard',
      minDays: 0,
      maxDays: 365,
    };
    render(<Filters filters={currentFilters} onFilterChange={mockOnFilterChange} />);

    const select = screen.getByRole('combobox');
    await userEvent.selectOption(select, '0-7');

    expect(mockOnFilterChange).toHaveBeenCalledWith({
      difficulty: 'Hard',
      minDays: 0,
      maxDays: 7,
    });
  });

  it('should handle switching between difficulty levels', async () => {
    const { rerender } = render(
      <Filters filters={mockFilters} onFilterChange={mockOnFilterChange} />
    );

    let easyButton = screen.getByText('Easy');
    await userEvent.click(easyButton);

    const updatedFilters = { ...mockFilters, difficulty: 'Easy' };
    rerender(<Filters filters={updatedFilters} onFilterChange={mockOnFilterChange} />);

    easyButton = screen.getByText('Easy');
    expect(easyButton).toHaveClass('bg-purple-600');
  });
});
