import {ADD_TO_CART} from '../constants'
import {REMOVE_FROM_CART} from '../constants'


export const addToCart = (data) => {
    console.warn("action called", data);
    return {
        type: ADD_TO_CART,
        payload: data
    }

}

export const removeFromCart = (id) => {
    return {
        type: REMOVE_FROM_CART,
        payload: id
    }
}