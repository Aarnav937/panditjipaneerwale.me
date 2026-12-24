import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ChristmasShop from './ChristmasShop';
import { loadTreeModule } from '../../lib/christmasTree';

vi.mock('../../lib/christmasTree', async (original) => ({ ...(await original()), loadTreeModule: vi.fn() }));
vi.mock('../../context/LanguageContext', () => ({ useLanguage: () => ({ t: (key) => key }) }));
vi.mock('../../context/WishlistContext', () => ({ useWishlist: () => ({ isInWishlist: () => false, toggleWishlist: vi.fn() }) }));

const products = [
  { id: 3, name: 'Fresh Paneer (500g)', category: 'Milk Products', price: 20, compareAtPrice: 21 },
  { id: 6, name: 'Amul Butter (100g)', category: 'Amul', price: 5, is_available: false },
];
const props = (more) => ({
  products, filteredProducts: products, categories: ['All', 'Amul'], selectedCategory: 'All', onSelectCategory: vi.fn(), searchQuery: '', onSearch: vi.fn(),
  cartItems: [], cartCount: 0, cartTotal: 0, addToCart: vi.fn(), updateQuantity: vi.fn(), onOpenCart: vi.fn(), onViewDetails: vi.fn(), onLeave: vi.fn(), onFail: vi.fn(), ...more,
});

describe('christmas shop', () => {
  let options, tree;
  beforeEach(() => {
    tree = { intro: vi.fn(), skip: vi.fn(), show: vi.fn(), focus: vi.fn(() => true), home: vi.fn(), insets: vi.fn(), spot: vi.fn(() => null), writing: vi.fn(() => null), dispose: vi.fn() };
    loadTreeModule.mockResolvedValue({ mountTree: vi.fn(async (_box, given) => { options = given; return tree; }) });
    // no flight to the bag: the test page cannot animate
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({ matches: query.includes('reduce'), media: query, addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn() }));
  });
  const ready = async () => { await waitFor(() => expect(tree.intro).toHaveBeenCalled()); act(() => options.onStage('shop')); };

  it('sells the pack that was tapped at the price of the shop', async () => {
    const given = props();
    render(<ChristmasShop {...given} />);
    await ready();
    act(() => options.onPick(3));
    expect(screen.getByRole('heading', { name: 'Fresh Paneer (500g)' })).toBeInTheDocument();
    expect(screen.getByText('AED 20')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Add to bag' }));
    expect(given.addToCart).toHaveBeenCalledWith(products[0]);
  });

  it('wishes in English, then in Hindi, and can be skipped', async () => {
    tree.writing.mockReturnValue({ top: 200, bottom: 500 });
    render(<ChristmasShop {...props()} />);
    await waitFor(() => expect(tree.intro).toHaveBeenCalled());
    act(() => options.onStage('english'));
    expect(screen.getByLabelText('Panditji wishes you a')).toBeInTheDocument();
    act(() => options.onStage('hindi'));
    expect(screen.getByLabelText('पंडित जी की ओर से')).toHaveAttribute('lang', 'hi');
    fireEvent.click(screen.getByRole('button', { name: 'Skip to the shop' }));
    await waitFor(() => expect(tree.skip).toHaveBeenCalled());
  });

  it('does not sell what is out of stock', async () => {
    render(<ChristmasShop {...props()} />);
    await ready();
    act(() => options.onPick(6));
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add to bag' })).not.toBeInTheDocument();
  });

  it('hangs only what the search found and lists it for people who cannot use the tree', async () => {
    const { rerender } = render(<ChristmasShop {...props()} />);
    await ready();
    rerender(<ChristmasShop {...props({ searchQuery: 'paneer' })} />);
    expect(screen.getByRole('list', { name: 'Products found' }).children).toHaveLength(1);
    await waitFor(() => expect(tree.show).toHaveBeenCalledWith([3]));
  });

  it('hands over to the regular shop when the tree cannot load', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    loadTreeModule.mockRejectedValue(new Error('no network'));
    const given = props();
    render(<ChristmasShop {...given} />);
    await waitFor(() => expect(given.onFail).toHaveBeenCalled());
  });

  it('cleans up when it closes', async () => {
    const { unmount } = render(<ChristmasShop {...props()} />);
    await ready();
    unmount();
    expect(tree.dispose).toHaveBeenCalled();
  });
});
