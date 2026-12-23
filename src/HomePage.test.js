import { render, screen, fireEvent } from '@testing-library/react';
import HomePage from './HomePage';

test('renders the home page heading', () => {
  render(<HomePage onLogout={() => {}} />);
  expect(screen.getByRole('heading', { name: 'Trang chủ' })).toBeInTheDocument();
});

test('calls onLogout when the logout button is clicked', () => {
  const onLogout = jest.fn();
  render(<HomePage onLogout={onLogout} />);
  fireEvent.click(screen.getByRole('button', { name: 'Đăng xuất' }));
  expect(onLogout).toHaveBeenCalledTimes(1);
});
