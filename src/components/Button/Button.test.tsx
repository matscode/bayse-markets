import { render, screen } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders primary button with default styling', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('bg-blue-600');
    expect(button).toHaveClass('text-white');
    expect(button).toHaveClass('rounded-lg');
  });

  it('renders transparent variant', () => {
    render(<Button variant="transparent">Transparent Button</Button>);
    
    const button = screen.getByRole('button', { name: /transparent button/i });
    expect(button).toHaveClass('bg-transparent');
    expect(button).toHaveClass('text-current');
  });

  it('allows overriding rounded class', () => {
    render(<Button rounded="full">Rounded Button</Button>);
    
    const button = screen.getByRole('button', { name: /rounded button/i });
    expect(button).toHaveClass('rounded-full');
    expect(button).not.toHaveClass('rounded-lg');
  });

  it('accepts additional className', () => {
    render(<Button className="custom-class">Custom Button</Button>);
    
    const button = screen.getByRole('button', { name: /custom button/i });
    expect(button).toHaveClass('custom-class');
  });

  it('passes through button attributes', () => {
    render(<Button disabled>Disabled Button</Button>);
    
    const button = screen.getByRole('button', { name: /disabled button/i });
    expect(button).toBeDisabled();
  });
});