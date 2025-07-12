import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';
import { CartItem, addToCart, removeFromCart, updateQuantity, clearCart, openCart, closeCart, setCartLoading } from './reducers';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Cart hooks
export const useCart = () => {
    const cart = useAppSelector((state) => state.cart);
    const dispatch = useAppDispatch();

    const cartItems = cart.items;
    const isOpen = cart.isOpen;
    const isLoading = cart.isLoading;

    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce((total, item) => total + (item.productPrice * item.quantity), 0);

    return {
        cartItems,
        isOpen,
        isLoading,
        cartItemCount,
        cartTotal,
        dispatch,
    };
};

export const useCartActions = () => {
    const dispatch = useAppDispatch();

    return {
        addToCart: (item: CartItem) => dispatch(addToCart(item)),
        removeFromCart: (documentId: string, size: string) =>
            dispatch(removeFromCart({ documentId, size })),
        updateQuantity: (documentId: string, size: string, quantity: number) =>
            dispatch(updateQuantity({ documentId, size, quantity })),
        clearCart: () => dispatch(clearCart()),
        openCart: () => dispatch(openCart()),
        closeCart: () => dispatch(closeCart()),
        setCartLoading: (loading: boolean) => dispatch(setCartLoading(loading)),
    };
};