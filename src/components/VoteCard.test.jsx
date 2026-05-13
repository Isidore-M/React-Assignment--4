import { render, screen, fireEvent } from '@testing-library/react';
import { test, expect, vi } from 'vitest'; // We added 'test' and 'expect' here!
import VoteCard from './VoteCard.jsx';
import '@testing-library/jest-dom';

test('it tells the parent when the button is clicked', () => {
  // 1. Create a "spy" function using Vitest's 'vi'
  const spy = vi.fn();

  // 2. Render the component with the spy
  render(<VoteCard name="React" count={10} onVote={spy} />);

  // 3. Find the button and click it
  const button = screen.getByRole('button');
  fireEvent.click(button);

  // 4. Check if the spy saw the click
  expect(spy).toHaveBeenCalledTimes(1);
});