import { useDispatch, useSelector } from "react-redux";
import { selectCountItems, selectGST, selectSubTotal, selectTotal } from "./cartSelectors";
import { addToCart, removeFromCart, updateQuantity, clearCart } from "./cartSlice";

export function useCart(){
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const subtotal = useSelector(selectSubTotal);
    const gst = useSelector(selectGST);
    const total = useSelector(selectTotal);
    const count = useSelector(selectCountItems);

    const add = (product, qty = 1) =>
        dispatch(addToCart({product, quantity: qty}));

    const remove = (productId) => 
        dispatch(removeFromCart(productId));

    const update = (id, qty) => 
        dispatch(updateQuantity({ id, quantity: qty }));

    const clear = () => 
        dispatch(clearCart());

    return { cartItems, subtotal, gst, total, add, remove, update, clear };
}