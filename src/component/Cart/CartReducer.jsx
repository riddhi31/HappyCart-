export const initialState = {
  items: [],
  total: 0
};

export function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      {
        const exist = state.items.find(item => item.id === action.payload.id);
        let updatedItems;
        if (exist) {
          updatedItems = state.items.map(item => item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item)
        } else {
          updatedItems = [...state.items, { ...action.payload, qty: 1 }];
        }
        const total = updatedItems.reduce((sum, item) => sum + item.price * item.qty, 0)
        return { items: updatedItems, total }
      }
    case 'REMOVE_FROM_CART':
      {
        const updatedItems = state.items.filter(item => {
          return (item.id !== action.payload)
        });
        const total = updatedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
        return { items: updatedItems, total };
      }
    case 'DECREMENT':
      {
        const updatedItems = state.items
          .map(item => item.id === action.payload ? { ...item, qty: item.qty - 1 } : item)
          .filter(item => item.qty > 0);

        const total = updatedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
        return { items: updatedItems, total };
      }

    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}