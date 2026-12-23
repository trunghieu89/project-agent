import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// HomePage được thay bằng bản giả: test này chỉ kiểm tra luồng đăng nhập.
jest.mock('./HomePage', () => ({ onLogout }) => (
  <button onClick={onLogout}>mock-logout</button>
));

function logIn(username, password) {
  fireEvent.change(screen.getByLabelText('Tài khoản'), {
    target: { value: username },
  });
  fireEvent.change(screen.getByLabelText('Mật khẩu'), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Đăng nhập' }));
}

test('đăng nhập đúng thì vào HomePage, đăng xuất thì về Login', () => {
  render(<App />);
  logIn('admin', '123456');
  fireEvent.click(screen.getByText('mock-logout'));
  expect(screen.getByLabelText('Tài khoản')).toHaveValue('');
});

test.each([
  ['admin', 'sai'],
  ['sai', '123456'],
])('đăng nhập sai (%s / %s) thì báo lỗi', (username, password) => {
  render(<App />);
  logIn(username, password);
  expect(screen.getByRole('alert')).toHaveTextContent('Sai tài khoản hoặc mật khẩu.');
  expect(screen.queryByText('mock-logout')).not.toBeInTheDocument();
});
