import { combineReducers, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { localStatesSlice } from '@/features/localState/local';

export interface CartItem {
    id: string;
    documentId: string;
    productName: string;
    productPrice: number;
    productImage: string;
    size: string;
    quantity: number;
    maxQuantity: number;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    isLoading: boolean;
}

const cartInitialState: CartState = {
    items: [],
    isOpen: false,
    isLoading: false,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: cartInitialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const existingItem = state.items.find(
                item => item.documentId === action.payload.documentId && item.size === action.payload.size
            );

            if (existingItem) {
                existingItem.quantity = Math.min(existingItem.quantity + action.payload.quantity, existingItem.maxQuantity);
            } else {
                state.items.push(action.payload);
            }
        },

        removeFromCart: (state, action: PayloadAction<{ documentId: string; size: string }>) => {
            state.items = state.items.filter(
                item => !(item.documentId === action.payload.documentId && item.size === action.payload.size)
            );
        },

        updateQuantity: (state, action: PayloadAction<{ documentId: string; size: string; quantity: number }>) => {
            const item = state.items.find(
                item => item.documentId === action.payload.documentId && item.size === action.payload.size
            );

            if (item) {
                item.quantity = Math.max(1, Math.min(action.payload.quantity, item.maxQuantity));
            }
        },

        clearCart: (state) => {
            state.items = [];
        },

        openCart: (state) => {
            state.isOpen = true;
        },

        closeCart: (state) => {
            state.isOpen = false;
        },

        setCartLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    setCartLoading,
} = cartSlice.actions;

const rootReducer = combineReducers({
    localStates: localStatesSlice.reducer,
    cart: cartSlice.reducer,
});

export default rootReducer;